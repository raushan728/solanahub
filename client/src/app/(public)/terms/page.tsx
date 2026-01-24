export default function TermsPage() {
  return (
    <div className="bg-background min-h-screen py-20">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose dark:prose-invert">
        <h1>Terms of Service</h1>
        <p className="lead">Last updated: October 28, 2024</p>
        
        <h2>1. Acceptance of Terms</h2>
        <p>By accessing and using SolanaHub ("the Platform"), you agree to comply with and be bound by these Terms of Service. If you do not agree, please do not use the Platform.</p>
        
        <h2>2. Decentralized Nature</h2>
        <p>SolanaHub is a decentralized application (dApp) running on the Solana blockchain. We do not have custody of your funds at any time. All transactions are executed directly between users via smart contracts.</p>
        
        <h2>3. User Responsibilities</h2>
        <p>You are responsible for maintaining the security of your wallet and private keys. SolanaHub cannot recover funds lost due to compromised wallets.</p>
        
        <h2>4. Fees</h2>
        <p>The Platform charges a 0.5% protocol fee on all completed milestones. This fee is automatically deducted by the smart contract.</p>
        
        <h2>5. Disputes</h2>
        <p>Disputes are resolved through our decentralized dispute resolution protocol. The decision of the jurors is final and enforced by the smart contract.</p>
      </article>
    </div>
  );
}
