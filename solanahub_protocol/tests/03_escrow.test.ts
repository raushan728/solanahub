import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { SolanahubProtocol } from "../target/types/solanahub_protocol";
import { expect } from "chai";
import {
  createProject,
  assignFreelancer,
  initializeEscrow,
} from "./test-helpers";

describe("Escrow Management", () => {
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
      title: "Escrow Project",
      totalBudget: 1000,
      milestoneCount: 2,
    });
    await assignFreelancer(program, client, projectId, freelancer.publicKey);
  });

  it("Should initialize escrow successfully", async () => {
    await initializeEscrow(program, client, projectId, [500, 500]);

    const [escrowPDA] = anchor.web3.PublicKey.findProgramAddressSync(
      [
        Buffer.from("escrow"),
        new anchor.BN(projectId).toArrayLike(Buffer, "le", 8),
      ],
      program.programId,
    );
    const escrow = await program.account.escrow.fetch(escrowPDA);
    expect(escrow.totalAmount.toNumber()).to.equal(1000);
  });
});
