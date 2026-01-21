import * as anchor from "@coral-xyz/anchor";
import { expect } from "chai";
import { program, provider } from "../utils";

describe("Suite: Milestone", () => {
  let client: anchor.web3.Keypair;
  let freelancer: anchor.web3.Keypair;
  const projectId = "milestone_proj";
  let projectPda: anchor.web3.PublicKey;
  let escrowPda: anchor.web3.PublicKey;
  let milestonePda: anchor.web3.PublicKey;
  const milestoneId = 1;
  const budget = new anchor.BN(1 * 1e9);

  before(async () => {
    client = anchor.web3.Keypair.generate();
    freelancer = anchor.web3.Keypair.generate();
    await provider.connection
      .requestAirdrop(client.publicKey, 5 * 1e9)
      .then((s) => provider.connection.confirmTransaction(s));
    await provider.connection
      .requestAirdrop(freelancer.publicKey, 1 * 1e9)
      .then((s) => provider.connection.confirmTransaction(s));

    [projectPda] = anchor.web3.PublicKey.findProgramAddressSync(
      [
        Buffer.from("project"),
        client.publicKey.toBuffer(),
        Buffer.from(projectId),
      ],
      program.programId,
    );
    [escrowPda] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("escrow"), projectPda.toBuffer()],
      program.programId,
    );
    [milestonePda] = anchor.web3.PublicKey.findProgramAddressSync(
      [
        Buffer.from("milestone"),
        projectPda.toBuffer(),
        Buffer.from([milestoneId]),
      ],
      program.programId,
    );

    const [globalStatePda] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("global_state")],
      program.programId,
    );

    // Init Project
    await program.methods
      .createProject(
        projectId,
        "Milestone Test",
        "hash",
        budget,
        new anchor.BN(Date.now() / 1000 + 99999),
        freelancer.publicKey,
      )
      .accounts({
        // @ts-ignore
        project: projectPda,
        globalState: globalStatePda,
        client: client.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .signers([client])
      .rpc();

    // Init Escrow
    await program.methods
      .initializeEscrow()
      .accounts({
        // @ts-ignore
        escrow: escrowPda,
        project: projectPda,
        client: client.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .signers([client])
      .rpc();
  });

  it("Client creates a milestone", async () => {
    await program.methods
      .createMilestone(milestoneId, "Phase 1", new anchor.BN(0.5 * 1e9))
      .accounts({
        // @ts-ignore
        milestone: milestonePda,
        project: projectPda,
        client: client.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .signers([client])
      .rpc();

    const m = await program.account.milestone.fetch(milestonePda);
    expect(m.amount.toNumber()).to.equal(0.5 * 1e9);
    expect(m.status).to.deep.equal({ pending: {} });
  });

  it("Freelancer submits deliverable", async () => {
    await program.methods
      .submitDeliverable("ipfs://deliverable")
      .accounts({
        // @ts-ignore
        milestone: milestonePda,
        project: projectPda,
        freelancer: freelancer.publicKey,
      })
      .signers([freelancer])
      .rpc();

    const m = await program.account.milestone.fetch(milestonePda);
    expect(m.status).to.deep.equal({ submitted: {} });
  });

  it("Client approves and funds are released", async () => {
    const freelancerBefore = await provider.connection.getBalance(
      freelancer.publicKey,
    );

    await program.methods
      .approveMilestone()
      .accounts({
        // @ts-ignore
        milestone: milestonePda,
        escrow: escrowPda,
        project: projectPda,
        client: client.publicKey,
        freelancer: freelancer.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .signers([client])
      .rpc();

    const m = await program.account.milestone.fetch(milestonePda);
    expect(m.status).to.deep.equal({ approved: {} });

    // Verify funds transfer
    const freelancerAfter = await provider.connection.getBalance(
      freelancer.publicKey,
    );
    const received = freelancerAfter - freelancerBefore;
    expect(received).to.be.closeTo(0.5 * 1e9, 10000);
  });
});
