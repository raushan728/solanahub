import * as anchor from "@coral-xyz/anchor";
import { expect } from "chai";
import { program, provider } from "../utils";

describe("Suite: Escrow", () => {
  let client: anchor.web3.Keypair;
  let freelancer: anchor.web3.Keypair;
  const projectId = "escrow_proj";
  let projectPda: anchor.web3.PublicKey;
  let escrowPda: anchor.web3.PublicKey;
  const budget = new anchor.BN(2 * 1e9); // 2 SOL

  before(async () => {
    client = anchor.web3.Keypair.generate();
    freelancer = anchor.web3.Keypair.generate();

    await provider.connection
      .requestAirdrop(client.publicKey, 5 * 1e9)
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

    const [globalStatePda] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("global_state")],
      program.programId,
    );

    // Pre-create project
    await program.methods
      .createProject(
        projectId,
        "Escrow Test",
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
  });

  it("Initializes Escrow and locks funds", async () => {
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

    const escrowAccount = await program.account.escrow.fetch(escrowPda);
    const escrowBalance = await provider.connection.getBalance(escrowPda);

    expect(escrowAccount.amountReleased.toNumber()).to.equal(0);
    expect(escrowAccount.totalAmount.toNumber()).to.equal(budget.toNumber());
    expect(escrowBalance).to.be.gte(budget.toNumber());
  });
});
