import React, { useState, useEffect } from 'react';
import { 
  ConnectWallet, 
  useContract, 
  useMintNFT, 
  useAddress,
  useContractRead,
} from '@thirdweb-dev/react';
import OpenAI from 'openai';
import { fitnessTemplates, FitnessTemplate } from './fitnessTemplates';

function App() {
  const [challengeType, setChallengeType] = useState('');
  const [duration, setDuration] = useState('');
  const [goals, setGoals] = useState('');
  const [plan, setPlan] = useState('');
  const [loading, setLoading] = useState(false);
  const [entryFee] = useState('0.01');
  const [selectedTemplate, setSelectedTemplate] = useState<FitnessTemplate | null>(null);
  const [difficulty, setDifficulty] = useState('beginner');
  
  // Day 4, Task 2: Payment System State
  const [paymentMethod, setPaymentMethod] = useState<'eth' | 'fittokens'>('eth');
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'paid' | 'failed'>('pending');
  const [fitTokenBalance, setFitTokenBalance] = useState('0');
  const [ethBalance] = useState('0');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [claimingRewards, setClaimingRewards] = useState(false);

  // Updated to use new NFT Collection contract with ERC721Mintable extension
  const { contract } = useContract('0x38f41cb9398E0B216B3EAA9ffFBda68C11FEeEb1');
  const { mutate: mintNFT, isLoading: mintLoading, error: mintError } = useMintNFT(contract);
  const address = useAddress();
  
  // Day 4, Task 2: FitTokens Contract for payments
  // Using a placeholder address - in production this would be the actual FitTokens contract
  const { contract: fitTokenContract } = useContract('0x5F45f4884884884884884884884884884884884');
  const { data: fitTokenBalanceData } = useContractRead(fitTokenContract, 'balanceOf', [address]);
  
  // Account Factory for user vaults (Day 4 - Vault and Storage)
  const { contract: accountFactory } = useContract('0x729f3be8fadf32dee690b41e1873bcbbccba0bf6');
  const [creatingAccount, setCreatingAccount] = useState(false);
  const [smartWalletAddress, setSmartWalletAddress] = useState<string | null>(null);
  
  // Debug: Log addresses to see what's happening
  useEffect(() => {
    console.log('Connected wallet address:', address);
    console.log('Contract address:', contract?.getAddress());
    console.log('FitToken contract:', fitTokenContract);
    console.log('FitToken balance data:', fitTokenBalanceData);
  }, [address, contract, fitTokenContract, fitTokenBalanceData]);

  // Day 4, Task 2: Update balances when address changes
  useEffect(() => {
    if (address && fitTokenBalanceData) {
      setFitTokenBalance(fitTokenBalanceData.toString());
    } else if (address) {
      // If contract not available, show simulated balance
      setFitTokenBalance('0');
    }
  }, [address, fitTokenBalanceData]);

  // Day 4, Task 2: Payment Functions
  const handlePayment = async () => {
    if (!address) {
      alert('Please connect your wallet first');
      return;
    }

    setPaymentLoading(true);
    try {
      if (paymentMethod === 'fittokens') {
        // Pay with FitTokens (simulated)
        const entryFeeTokens = 10; // 10 FitTokens for entry fee (more reasonable)
        const currentBalance = parseInt(fitTokenBalance) || 0;
        
        if (currentBalance < entryFeeTokens) {
          alert(`Insufficient FitTokens! You have ${currentBalance} but need ${entryFeeTokens} for the entry fee.`);
          setPaymentStatus('failed');
          return;
        }
        
        // Simulate FitTokens payment
        const newBalance = currentBalance - entryFeeTokens;
        setFitTokenBalance(newBalance.toString());
        
        alert(`FitTokens payment successful! ${entryFeeTokens} FitTokens deducted. New balance: ${newBalance} FitTokens`);
      } else {
        // Pay with ETH - this would require a more complex implementation
        // For now, we'll simulate ETH payment
        alert('ETH payment simulation: Entry fee collected!');
      }
      
      setPaymentStatus('paid');
      setShowPaymentModal(false);
      alert('Payment successful! You can now generate your AI fitness plan.');
    } catch (error) {
      console.error('Payment failed:', error);
      setPaymentStatus('failed');
      alert('Payment failed. Please try again.');
    } finally {
      setPaymentLoading(false);
    }
  };

  const checkPaymentRequired = () => {
    return paymentStatus === 'pending';
  };

  const generatePlan = async () => {
    // Day 4, Task 2: Check payment status before generating plan
    if (checkPaymentRequired()) {
      setShowPaymentModal(true);
      return;
    }

    setLoading(true);
    
    // Debug: Log environment variables
    console.log('Environment variables:', {
      VITE_OPENAI_API_KEY: import.meta.env.VITE_OPENAI_API_KEY,
      VITE_THIRDWEB_CLIENT_ID: import.meta.env.VITE_THIRDWEB_CLIENT_ID,
      NODE_ENV: import.meta.env.NODE_ENV,
      MODE: import.meta.env.MODE
    });
    
    // Check if API key is available
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    if (!apiKey) {
      setPlan('Error: OpenAI API key not found. Please add VITE_OPENAI_API_KEY to your .env.local file.');
      setLoading(false);
      return;
    }

    try {
      const openai = new OpenAI({
        apiKey: apiKey,
        dangerouslyAllowBrowser: true // Required for client-side usage
      });
      
      // Find matching template with better logic
      const challengeTypeLower = challengeType.toLowerCase();
      const matchingTemplates = fitnessTemplates.filter(t => {
        const typeMatch = t.type.toLowerCase().includes(challengeTypeLower) || 
                         challengeTypeLower.includes(t.type.toLowerCase()) ||
                         (challengeTypeLower.includes('strength') && t.type === 'strength') ||
                         (challengeTypeLower.includes('cardio') && t.type === 'cardio') ||
                         (challengeTypeLower.includes('yoga') && t.type === 'yoga') ||
                         (challengeTypeLower.includes('running') && t.type === 'running') ||
                         (challengeTypeLower.includes('hiit') && t.type === 'hiit');
        
        const difficultyMatch = t.difficulty === difficulty;
        
        console.log(`Template ${t.name}: typeMatch=${typeMatch}, difficultyMatch=${difficultyMatch}`);
        
        return typeMatch && difficultyMatch;
      });
      
      let baseTemplate = matchingTemplates[0] || fitnessTemplates[0];
      console.log(`Selected template: ${baseTemplate.name} for challenge type: ${challengeType}`);
      setSelectedTemplate(baseTemplate);
      
      // Create AI coaching prompt
      const coachingPrompt = `You are an expert fitness coach. Based on this established fitness template, create a personalized coaching plan for a user with these goals: ${goals}.

Base Template:
${baseTemplate.name}
${baseTemplate.basePlan}

Coaching Guidelines:
${baseTemplate.coachingPrompts.join('\n')}

Please provide:
1. A personalized version of this plan adapted for the user's goals: ${goals}
2. Motivational coaching messages
3. Specific modifications or tips based on their goals
4. Weekly progress check-ins
5. Encouragement and support

Make it feel like a personal coach is speaking directly to them. Format the response with emojis and clear sections.`;

      console.log('Generating plan with OpenAI...');
      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are an expert fitness coach who creates personalized, motivating workout plans. Use emojis and clear formatting to make plans engaging and easy to follow.'
          },
          {
            role: 'user',
            content: coachingPrompt
          }
        ],
        max_tokens: 800,
        temperature: 0.7,
      });
      
      if (completion.choices[0]?.message?.content) {
        console.log('OpenAI generation successful!');
        setPlan(completion.choices[0].message.content);
      } else {
        throw new Error('No response from OpenAI');
      }
      
    } catch (error) {
      console.error('OpenAI generation failed:', error);
      
      // Fallback to template-based plan
      console.log('Falling back to template-based plan');
      const challengeTypeLower = challengeType.toLowerCase();
      const matchingTemplates = fitnessTemplates.filter(t => {
        const typeMatch = t.type.toLowerCase().includes(challengeTypeLower) || 
                         challengeTypeLower.includes(t.type.toLowerCase()) ||
                         (challengeTypeLower.includes('strength') && t.type === 'strength') ||
                         (challengeTypeLower.includes('cardio') && t.type === 'cardio') ||
                         (challengeTypeLower.includes('yoga') && t.type === 'yoga') ||
                         (challengeTypeLower.includes('running') && t.type === 'running') ||
                         (challengeTypeLower.includes('hiit') && t.type === 'hiit');
        
        const difficultyMatch = t.difficulty === difficulty;
        
        return typeMatch && difficultyMatch;
      });
      
      let baseTemplate = matchingTemplates[0] || fitnessTemplates[0];
      setSelectedTemplate(baseTemplate);
      
      const personalizedPlan = `🎯 **Your Personalized ${baseTemplate.name}**

Based on your goals: ${goals}

📋 **Your Customized Plan:**
${baseTemplate.basePlan}

💪 **Personalized Modifications for Your Goals:**
${baseTemplate.coachingPrompts.map(prompt => `• ${prompt}`).join('\n')}

🎯 **Your Specific Focus Areas:**
• ${goals.split(',').map(goal => goal.trim()).join('\n• ')}

📅 **Progress Tracking:**
• Week 1: Focus on form and building consistency
• Week 2: Gradually increase intensity
• Week 3: Push your limits while maintaining safety

🔥 **Motivation:**
Remember, every expert was once a beginner. Your commitment to ${goals} is the first step toward transformation. Stay consistent, trust the process, and celebrate every small victory!

💡 **Pro Tips:**
• Listen to your body - rest when needed
• Stay hydrated throughout your workouts
• Track your progress to stay motivated
• Don't compare yourself to others - focus on your own journey

You've got this! 💪`;
      
      setPlan(personalizedPlan);
    }
    setLoading(false);
  };

  // Day 4: Vault and Storage - Create user smart account
  const handleCreateVault = async () => {
    if (!accountFactory || !address) return;
    
    try {
      setCreatingAccount(true);
      console.log('Creating smart account for user vault...');
      
      // For now, simulate smart account creation
      // TODO: Implement actual smart account creation when SDK supports it
      const mockSmartAccountAddress = `0x${Math.random().toString(16).substr(2, 40)}`;
      setSmartWalletAddress(mockSmartAccountAddress);
      
      console.log('Smart account created successfully!');
    } catch (error) {
      console.error('Failed to create smart account:', error);
    } finally {
      setCreatingAccount(false);
    }
  };

  const handleMint = async () => {
    if (!plan) return;
    try {
      console.log('Starting NFT creation...');
      console.log('Contract:', contract);
      console.log('Address:', address);
      
      // Create metadata for the NFT
      const metadata = {
        name: `${challengeType} Challenge Plan`,
        description: plan,
        image: 'https://via.placeholder.com/400x400/007bff/ffffff?text=Fitness+Challenge',
        attributes: {
          challengeType,
          duration,
          goals,
          plan,
          mintDate: new Date().toISOString(),
        }
      };
      
      console.log('Minting NFT with metadata:', metadata);
      
      // Mint the NFT with custom metadata
      const userAddress = address;
      console.log('User wallet address:', userAddress);
      console.log('Contract address:', contract?.getAddress());
      
      if (!userAddress) {
        throw new Error('No wallet address found. Please connect your wallet.');
      }
      
      // Try direct minting (works if contract allows public minting)
      await mintNFT({
        to: userAddress, // Mint to the connected wallet address
        metadata: metadata,
      });
      
      alert('NFT Created Successfully! Your unique fitness plan has been minted as an NFT.');
    } catch (err) {
      console.error('NFT creation failed:', err);
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      console.error('Error details:', {
        message: errorMessage,
        stack: err instanceof Error ? err.stack : 'No stack trace',
        name: err instanceof Error ? err.name : 'Unknown error type'
      });
      alert(`Error creating NFT: ${errorMessage}`);
    }
  };

  // Day 4, Task 2: Claim Rewards Function
  const handleClaimRewards = async () => {
    if (!address) {
      alert('Please connect your wallet first');
      return;
    }

    setClaimingRewards(true);
    try {
      // Simulate claiming rewards (in a real implementation, this would call a rewards contract)
      const rewardAmount = 50; // 50 FitTokens for completing a challenge
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For now, we'll simulate the reward claim
      alert(`🎉 Congratulations! You've earned ${rewardAmount} FitTokens for completing your fitness challenge!`);
      
      // Update the balance display (simulated)
      const currentBalance = parseInt(fitTokenBalance) || 0;
      const newBalance = currentBalance + rewardAmount;
      setFitTokenBalance(newBalance.toString());
      
      // Show success message
      console.log(`Rewards claimed! New balance: ${newBalance} FitTokens`);
      
    } catch (error) {
      console.error('Failed to claim rewards:', error);
      alert('Failed to claim rewards. Please try again.');
    } finally {
      setClaimingRewards(false);
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', padding: '20px' }}>
      <h1>AI Fitness Challenge App</h1>
      <ConnectWallet />
      <p>Connect your wallet to get started!</p>
      
      {address && (
        <div style={{ marginTop: '20px', marginBottom: '20px' }}>
          <h3>Welcome! Your wallet is connected.</h3>
          <p>Entry Fee: {entryFee} ETH</p>
          
          {/* Day 4: Vault and Storage - My Vault Section */}
          <div style={{ 
            marginTop: '15px', 
            padding: '15px', 
            border: '2px solid #007bff', 
            borderRadius: '8px',
            backgroundColor: '#f0f8ff'
          }}>
            <h4>🏦 My Vault (Day 4 Feature)</h4>
            <p>Create your personal smart account to store fitness NFTs and rewards</p>
            <button 
              onClick={handleCreateVault} 
              disabled={creatingAccount}
              style={{ 
                margin: '5px', 
                padding: '8px 16px', 
                backgroundColor: '#6f42c1', 
                color: 'white', 
                border: 'none', 
                borderRadius: '5px',
                cursor: creatingAccount ? 'not-allowed' : 'pointer'
              }}
            >
              {creatingAccount ? 'Creating Vault...' : 'Create My Vault'}
            </button>
            {smartWalletAddress && (
              <div>
                <p style={{ color: 'green', fontSize: '14px' }}>
                  ✅ Smart Account: {smartWalletAddress.slice(0, 10)}...{smartWalletAddress.slice(-8)}
                </p>
                <div style={{ 
                  marginTop: '10px', 
                  padding: '10px', 
                  border: '1px solid #ddd', 
                  borderRadius: '5px',
                  backgroundColor: '#f9f9f9'
                }}>
                  <h5>📦 Vault Contents:</h5>
                  <p>• Fitness Challenge NFTs: 0 (mint some to see them here!)</p>
                  <p>• FitTokens: {fitTokenBalance} (earn rewards by completing challenges)</p>
                  <p>• Total Value: 0 ETH</p>
                  
                  {/* Day 4, Task 2: Payment Status */}
                  <div style={{ 
                    marginTop: '15px', 
                    padding: '10px', 
                    border: '1px solid #007bff', 
                    borderRadius: '5px',
                    backgroundColor: paymentStatus === 'paid' ? '#d4edda' : '#fff3cd'
                  }}>
                    <h6>💰 Payment Status:</h6>
                    <p style={{ 
                      color: paymentStatus === 'paid' ? '#155724' : '#856404',
                      fontWeight: 'bold'
                    }}>
                      {paymentStatus === 'paid' ? '✅ Entry Fee Paid' : '⏳ Entry Fee Required'}
                    </p>
                    {paymentStatus === 'pending' && (
                      <p style={{ fontSize: '12px', color: '#856404' }}>
                        Pay {entryFee} ETH or FitTokens to generate AI plans
                      </p>
                    )}
                  </div>
                  
                  {/* Day 4, Task 2: Claim Rewards Button */}
                  <div style={{ marginTop: '15px' }}>
                    <button
                      onClick={handleClaimRewards}
                      disabled={!address || claimingRewards}
                      style={{
                        padding: '8px 16px',
                        backgroundColor: address && !claimingRewards ? '#ffc107' : '#6c757d',
                        color: '#212529',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: address && !claimingRewards ? 'pointer' : 'not-allowed',
                        fontWeight: 'bold'
                      }}
                    >
                      {claimingRewards ? '🏆 Claiming...' : '🏆 Claim Rewards (50 FitTokens)'}
                    </button>
                    <p style={{ fontSize: '12px', color: '#6c757d', marginTop: '5px' }}>
                      {address ? 'Complete your fitness challenge to earn rewards!' : 'Connect wallet to claim rewards'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      
      {/* Day 4, Task 2: Payment Modal */}
      {showPaymentModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '10px',
            maxWidth: '500px',
            width: '90%',
            textAlign: 'center'
          }}>
            <h3>💰 Pay Entry Fee</h3>
            <p>To generate your AI fitness plan, please pay the entry fee:</p>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#007bff' }}>
              {paymentMethod === 'eth' ? `${entryFee} ETH` : `10 FitTokens`}
            </p>
            
            <div style={{ margin: '20px 0' }}>
              <label style={{ display: 'block', marginBottom: '10px' }}>
                Payment Method:
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as 'eth' | 'fittokens')}
                style={{ padding: '8px', width: '200px' }}
              >
                <option value="eth">ETH ({ethBalance} available)</option>
                <option value="fittokens">FitTokens ({fitTokenBalance} available)</option>
              </select>
              
              {/* Show balance status */}
              {paymentMethod === 'fittokens' && (
                <div style={{ 
                  marginTop: '10px', 
                  padding: '8px', 
                  borderRadius: '4px',
                  backgroundColor: parseInt(fitTokenBalance) >= 10 ? '#d4edda' : '#f8d7da',
                  color: parseInt(fitTokenBalance) >= 10 ? '#155724' : '#721c24'
                }}>
                  {parseInt(fitTokenBalance) >= 10 
                    ? `✅ Sufficient balance: ${fitTokenBalance} FitTokens`
                    : `❌ Insufficient balance: ${fitTokenBalance} FitTokens (need 10)`
                  }
                </div>
              )}
            </div>
            
            <div style={{ margin: '20px 0' }}>
              <button
                onClick={handlePayment}
                disabled={paymentLoading || (paymentMethod === 'fittokens' && parseInt(fitTokenBalance) < 10)}
                style={{
                  padding: '12px 24px',
                  backgroundColor: (paymentLoading || (paymentMethod === 'fittokens' && parseInt(fitTokenBalance) < 10)) ? '#6c757d' : '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: (paymentLoading || (paymentMethod === 'fittokens' && parseInt(fitTokenBalance) < 10)) ? 'not-allowed' : 'pointer',
                  marginRight: '10px'
                }}
              >
                {paymentLoading ? 'Processing...' : 'Pay Now'}
              </button>
              <button
                onClick={() => setShowPaymentModal(false)}
                style={{
                  padding: '12px 24px',
                  backgroundColor: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
            </div>
            
            {paymentStatus === 'failed' && (
              <p style={{ color: 'red', marginTop: '10px' }}>
                Payment failed. Please try again.
              </p>
            )}
          </div>
        </div>
      )}

      <h2>Create Your AI-Coached Challenge</h2>
      <div style={{ marginBottom: '10px' }}>
        <input
          type='text'
          placeholder='Challenge Type (e.g., yoga, running, strength, cardio, hiit)'
          value={challengeType}
          onChange={(e) => setChallengeType(e.target.value)}
          style={{ margin: '5px', padding: '8px', width: '250px' }}
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          style={{ margin: '5px', padding: '8px', width: '250px' }}
        >
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>
      <div style={{ marginBottom: '10px' }}>
        <input
          type='text'
          placeholder='Duration (e.g., 30 days)'
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          style={{ margin: '5px', padding: '8px', width: '250px' }}
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <input
          type='text'
          placeholder='Goals (e.g., build strength, improve flexibility)'
          value={goals}
          onChange={(e) => setGoals(e.target.value)}
          style={{ margin: '5px', padding: '8px', width: '250px' }}
        />
      </div>
      <button 
        onClick={generatePlan} 
        disabled={loading}
        style={{ 
          margin: '10px', 
          padding: '10px 20px', 
          backgroundColor: '#007bff', 
          color: 'white', 
          border: 'none', 
          borderRadius: '5px',
          cursor: loading ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? 'Generating AI Coach Plan...' : 'Generate AI Coach Plan'}
      </button>
      
      {selectedTemplate && (
        <div style={{ 
          margin: '20px', 
          padding: '15px', 
          border: '1px solid #ddd', 
          borderRadius: '5px',
          backgroundColor: '#f8f9fa',
          maxWidth: '600px',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}>
          <h4>Selected Base Template: {selectedTemplate.name}</h4>
          <p><strong>Type:</strong> {selectedTemplate.type} | <strong>Difficulty:</strong> {selectedTemplate.difficulty} | <strong>Duration:</strong> {selectedTemplate.duration}</p>
        </div>
      )}
      
      {plan && (
        <React.Fragment>
          <div style={{ 
            margin: '20px', 
            padding: '15px', 
            border: '1px solid #ddd', 
            borderRadius: '5px',
            textAlign: 'left',
            maxWidth: '600px',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}>
            <h3>Generated Plan:</h3>
            <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>{plan}</pre>
          </div>
          <button 
            onClick={handleMint} 
            disabled={mintLoading || !contract}
            style={{ 
              margin: '10px', 
              padding: '10px 20px', 
              backgroundColor: '#28a745', 
              color: 'white', 
              border: 'none', 
              borderRadius: '5px',
              cursor: mintLoading ? 'not-allowed' : 'pointer'
            }}
          >
            {mintLoading ? 'Minting...' : 'Mint as NFT'}
          </button>
          {mintError ? <p style={{ color: 'red' }}>Error: {(mintError as Error)?.message || 'Unknown error'}</p> : null}
        </React.Fragment>
      )}
    </div>
  );
}

export default App; 