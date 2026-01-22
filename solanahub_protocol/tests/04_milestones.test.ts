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

describe("Milestone Operations", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  const program = anchor.workspace
    .SolanahubProtocol as Program<SolanahubProtocol>;

  let client: anchor.web3.Keypair;
  let freelancer: anchor.web3.Keypair;
  let projectId: number;

  beforeEach(async () => {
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
      title: "Milestone Project",
      totalBudget: 1000,
      milestoneCount: 1,
    });
    await assignFreelancer(program, client, projectId, freelancer.publicKey);
    await initializeEscrow(program, client, projectId, [1000]);
  });

  it("Should create a milestone", async () => {
    await createMilestone(program, client, projectId, 0, 1000);

    const [milestonePDA] = anchor.web3.PublicKey.findProgramAddressSync(
      [
        Buffer.from("milestone"),
        new anchor.BN(projectId).toArrayLike(Buffer, "le", 8),
        new Uint8Array([0]),
      ],
      program.programId,
    );
    const milestone = await program.account.milestone.fetch(milestonePDA);
    expect(milestone.amount.toNumber()).to.equal(1000);
    // MilestoneStatus::Pending is default? Yes.
  });
});
