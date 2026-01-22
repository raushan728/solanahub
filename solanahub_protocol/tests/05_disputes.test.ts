import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { SolanahubProtocol } from "../target/types/solanahub_protocol";
import { expect } from "chai";
import {
  createProject,
  assignFreelancer,
  initializeEscrow,
  createMilestone,
} from "./test-helpers";

describe("Dispute Resolution", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  const program = anchor.workspace
    .SolanahubProtocol as Program<SolanahubProtocol>;

  let client: anchor.web3.Keypair;
  let freelancer: anchor.web3.Keypair;
  let projectId: number;

  beforeEach(async () => {
    // Ensure global state initialized (handled by helpers implicitly or manual check)
    // Re-use logic from 04_disputes.test.ts but streamlined

    // Check if initialized
    const [globalStatePDA] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("global_state")],
      program.programId,
    );
    const globalState = await program.account.globalState.fetchNullable(
      globalStatePDA,
    );
    if (!globalState) {
      const admin = anchor.web3.Keypair.generate();
      await provider.connection.requestAirdrop(
        admin.publicKey,
        10 * anchor.web3.LAMPORTS_PER_SOL,
      );
      await new Promise((resolve) => setTimeout(resolve, 1000));
      await program.methods
        .initialize()
        .accounts({
          globalState: globalStatePDA,
          admin: admin.publicKey,
        } as any)
        .signers([admin])
        .rpc();
    }

    client = anchor.web3.Keypair.generate();
    freelancer = anchor.web3.Keypair.generate();
    await provider.connection.requestAirdrop(
      client.publicKey,
      2 * anchor.web3.LAMPORTS_PER_SOL,
    );
    await provider.connection.requestAirdrop(
      freelancer.publicKey,
      2 * anchor.web3.LAMPORTS_PER_SOL,
    );
    await new Promise((resolve) => setTimeout(resolve, 1000));

    projectId = await createProject(program, client, {
      title: "Dispute Project",
      totalBudget: 1000,
      milestoneCount: 1,
    });
    await assignFreelancer(program, client, projectId, freelancer.publicKey);
    await initializeEscrow(program, client, projectId, [1000]);
    await createMilestone(program, client, projectId, 0, 1000);
  });

  it("Client can raise a dispute", async () => {
    const milestoneIndex = 0;
    const descriptionHash = Buffer.from(
      "dispute_reason".padEnd(32, " "),
    ).subarray(0, 32);

    const [disputePDA] = anchor.web3.PublicKey.findProgramAddressSync(
      [
        Buffer.from("dispute"),
        new anchor.BN(projectId).toArrayLike(Buffer, "le", 8),
        new Uint8Array([milestoneIndex]),
      ],
      program.programId,
    );
    const [projectPDA] = anchor.web3.PublicKey.findProgramAddressSync(
      [
        Buffer.from("project"),
        new anchor.BN(projectId).toArrayLike(Buffer, "le", 8),
      ],
      program.programId,
    );
    const [globalStatePDA] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("global_state")],
      program.programId,
    );

    await program.methods
      .raiseDispute(
        new anchor.BN(projectId),
        milestoneIndex,
        Array.from(descriptionHash),
      )
      .accounts({
        project: projectPDA,
        dispute: disputePDA,
        globalState: globalStatePDA,
        initiator: client.publicKey,
      } as any)
      .signers([client])
      .rpc();

    const dispute = await program.account.dispute.fetch(disputePDA);
    expect(dispute.initiator.toString()).to.equal(client.publicKey.toString());
  });

  it("Freelancer can raise a dispute", async () => {
    // Different milestone or new project? Re-use milestone if open or create new test context?
    // Since beforeEach resets, we can reuse.
    const milestoneIndex = 0;
    const descriptionHash = Buffer.from(
      "freelancer_dispute".padEnd(32, " "),
    ).subarray(0, 32);

    const [disputePDA] = anchor.web3.PublicKey.findProgramAddressSync(
      [
        Buffer.from("dispute"),
        new anchor.BN(projectId).toArrayLike(Buffer, "le", 8),
        new Uint8Array([milestoneIndex]),
      ],
      program.programId,
    );
    const [projectPDA] = anchor.web3.PublicKey.findProgramAddressSync(
      [
        Buffer.from("project"),
        new anchor.BN(projectId).toArrayLike(Buffer, "le", 8),
      ],
      program.programId,
    );
    const [globalStatePDA] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("global_state")],
      program.programId,
    );

    await program.methods
      .raiseDispute(
        new anchor.BN(projectId),
        milestoneIndex,
        Array.from(descriptionHash),
      )
      .accounts({
        project: projectPDA,
        dispute: disputePDA,
        globalState: globalStatePDA,
        initiator: freelancer.publicKey,
      } as any)
      .signers([freelancer])
      .rpc();

    const dispute = await program.account.dispute.fetch(disputePDA);
    expect(dispute.initiator.toString()).to.equal(
      freelancer.publicKey.toString(),
    );
  });
});
