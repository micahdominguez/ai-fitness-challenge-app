import React, { useState, useEffect } from 'react';
import { 
  ConnectWallet, 
  useContract, 
  useMintNFT, 
  useAddress,
} from '@thirdweb-dev/react';
import OpenAI from 'openai';
import { fitnessTemplates, getTemplateById, FitnessTemplate } from './fitnessTemplates';

function App() {
  const [challengeType, setChallengeType] = useState('');
  const [duration, setDuration] = useState('');
  const [goals, setGoals] = useState('');
  const [plan, setPlan] = useState('');
  const [loading, setLoading] = useState(false);
  const [entryFee, setEntryFee] = useState('0.01');
  const [selectedTemplate, setSelectedTemplate] = useState<FitnessTemplate | null>(null);
  const [difficulty, setDifficulty] = useState('beginner');

  // Updated to use new NFT Collection contract with ERC721Mintable extension
  const { contract } = useContract('0x38f41cb9398E0B216B3EAA9ffFBda68C11FEeEb1');
  const { mutate: mintNFT, isLoading: mintLoading, error: mintError } = useMintNFT(contract);
  const address = useAddress();
  
  // Debug: Log addresses to see what's happening
  useEffect(() => {
    console.log('Connected wallet address:', address);
    console.log('Contract address:', contract?.getAddress());
  }, [address, contract]);

  const generatePlan = async () => {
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

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', padding: '20px' }}>
      <h1>AI Fitness Challenge App</h1>
      <ConnectWallet />
      <p>Connect your wallet to get started!</p>
      
      {address && (
        <div style={{ marginTop: '20px', marginBottom: '20px' }}>
          <h3>Welcome! Your wallet is connected.</h3>
          <p>Entry Fee: {entryFee} ETH</p>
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