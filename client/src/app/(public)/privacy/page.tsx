export default function PrivacyPage() {
  return (
    <div className="bg-background min-h-screen py-20">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose dark:prose-invert">
        <h1>Privacy Policy</h1>
        <p className="lead">Last updated: October 28, 2024</p>
        
        <h2>1. Data Collection</h2>
        <p>As a decentralized platform, we collect minimal personal data. Your interactions with the blockchain are public by nature. We may collect your email address if you choose to provide it for notifications.</p>
        
        <h2>2. Blockchain Data</h2>
        <p>Please note that all transactions on the Solana blockchain are public and permanent. Do not store sensitive personal information in on-chain memos or data fields.</p>
        
        <h2>3. Local Storage</h2>
        <p>We use local storage on your device to save your preferences (such as theme and language). This data never leaves your device.</p>
        
        <h2>4. Third-Party Services</h2>
        <p>We may use third-party services like RPC providers and IPFS gateways to facilitate your interaction with the Platform.</p>
      </article>
    </div>
  );
}
