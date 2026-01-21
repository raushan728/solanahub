import * as anchor from "@coral-xyz/anchor";
import { expect } from "chai";
import { program, provider } from "../utils";

describe("Suite: Registry", () => {
  const admin = provider.wallet; // Using provider wallet as admin for init
  const [globalStatePda] = anchor.web3.PublicKey.findProgramAddressSync(
    [Buffer.from("global_state")],
    program.programId,
  );

  it("Initializes Global State", async () => {
    const account = await provider.connection.getAccountInfo(globalStatePda);
    if (!account) {
      await program.methods
        .initializeGlobalState()
        .accounts({
          // @ts-ignore
          globalState: globalStatePda,
          admin: admin.publicKey,
          systemProgram: anchor.web3.SystemProgram.programId,
        })
        .rpc();
    }

    const state = await program.account.globalState.fetch(globalStatePda);
    expect(state.admin.toBase58()).to.equal(admin.publicKey.toBase58());
  });

  it("Creates a Project successfully", async () => {
    const client = anchor.web3.Keypair.generate();
    const freelancer = anchor.web3.Keypair.generate();
    const projectId = "proj_001";
    const title = "DeFi Dashboard";
    const descriptionHash = "QmHash...";
    const budget = new anchor.BN(1000000000); // 1 SOL
    const deadline = new anchor.BN(Math.floor(Date.now() / 1000) + 86400); // +1 day

    await provider.connection
      .requestAirdrop(client.publicKey, 2 * 1e9)
      .then((s) => provider.connection.confirmTransaction(s));

    const [projectPda] = anchor.web3.PublicKey.findProgramAddressSync(
      [
        Buffer.from("project"),
        client.publicKey.toBuffer(),
        Buffer.from(projectId),
      ],
      program.programId,
    );

    await program.methods
      .createProject(
        projectId,
        title,
        descriptionHash,
        budget,
        deadline,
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

    const projectAccount = await program.account.project.fetch(projectPda);
    expect(projectAccount.title).to.equal(title);
    expect(projectAccount.freelancer.toBase58()).to.equal(
      freelancer.publicKey.toBase58(),
    ); // Verify freelancer stored
    expect(projectAccount.client.toBase58()).to.equal(
      client.publicKey.toBase58(),
    );
  });

  it("Fails to create project with invalid deadline", async () => {
    const client = anchor.web3.Keypair.generate();
    const freelancer = anchor.web3.Keypair.generate();
    await provider.connection
      .requestAirdrop(client.publicKey, 1e9)
      .then((s) => provider.connection.confirmTransaction(s));

    const projectId = "proj_bad";
    const pastDeadline = new anchor.BN(Math.floor(Date.now() / 1000) - 100);

    const [projectPda] = anchor.web3.PublicKey.findProgramAddressSync(
      [
        Buffer.from("project"),
        client.publicKey.toBuffer(),
        Buffer.from(projectId),
      ],
      program.programId,
    );

    try {
      await program.methods
        .createProject(
          projectId,
          "Bad",
          "hash",
          new anchor.BN(100),
          pastDeadline,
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
      expect.fail("Should have failed");
    } catch (err) {
      expect((err as any).error.errorCode.code).to.equal("InvalidDeadline");
    }
  });
});
