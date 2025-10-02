'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';

const BetSchema = z.object({
  minecraftName: z.string().min(3, 'Minecraft name must be at least 3 characters.'),
  discordUsername: z.string().min(2, 'Discord username must be at least 2 characters.'),
  betAmount: z.coerce.number().min(250, 'Minimum bet is 250.'),
  gameId: z.string(),
});

export async function placeBet(prevState: any, formData: FormData) {
  const rawFormData = Object.fromEntries(formData.entries());
  
  const parsed = BetSchema.safeParse(rawFormData);

  if (!parsed.success) {
    return { success: false, message: 'Invalid form data.', errors: parsed.error.flatten().fieldErrors };
  }

  const { minecraftName, discordUsername, gameId, betAmount } = parsed.data;
  
  // Generate a predictable but unique-ish access code for the user
  const accessCode = `${gameId.slice(0, 4)}-${minecraftName.slice(0, 3)}-${Math.floor(100 + Math.random() * 900)}`;
  
  console.log('--- NEW BET PLACED ---');
  console.log('Game:', gameId);
  console.log('Minecraft Name:', minecraftName);
  console.log('Discord Username:', discordUsername);
  console.log('Bet Amount:', betAmount);
  console.log('Generated Access Code (for admin):', accessCode);
  console.log('----------------------');

  // Send notification to Discord webhook
  if (process.env.DISCORD_WEBHOOK_URL) {
    try {
      await fetch(process.env.DISCORD_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          embeds: [
            {
              title: 'New Bet Placed!',
              color: 0xffff00,
              fields: [
                { name: 'Game', value: gameId, inline: true },
                { name: 'Minecraft Name', value: minecraftName, inline: true },
                { name: 'Discord Username', value: discordUsername, inline: true },
                { name: 'Bet Amount', value: `$${betAmount}`, inline: false },
                { name: 'Generated Access Code', value: `\`${accessCode}\``, inline: false },
              ],
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      });
    } catch (error) {
      console.error('Failed to send Discord notification:', error);
    }
  }

  // NOTE: In a real app, this code would be stored securely in a database
  // associated with the user's session or bet ID.
  // For this demo, we'll just check against the generated code.
  process.env[`ACCESS_CODE_${gameId}`] = accessCode;
  // Storing bet amount to be retrieved later by game shell.
  // THIS IS NOT SECURE FOR A REAL APP. Use a database instead.
  process.env[`BET_AMOUNT_FOR_CODE_${accessCode}`] = String(betAmount);


  return { 
    success: true, 
    message: 'Bet placed successfully! You will be contacted on Discord with a code once your payment is confirmed.' 
  };
}

export async function verifyCode(prevState: any, formData: FormData) {
  const gameId = formData.get('gameId') as string | null;
  const code = formData.get('code') as string;

  if (!code) {
    return { success: false, message: 'Please enter a code.' };
  }

  // If gameId is present, we are verifying within a specific game page
  if (gameId) {
    const expectedCode = process.env[`ACCESS_CODE_${gameId}`];
    if (code === expectedCode) {
      return { success: true };
    }
    return { success: false, message: 'Invalid access code. Please try again.' };
  } else {
    // If no gameId, we're on the home page. We need to find which game this code belongs to.
    const gameIdPart = code.split('-')[0];
    if (!gameIdPart) {
      return { success: false, message: 'Invalid code format.' };
    }
    // This is a simplified lookup. A real app would query a database.
    const potentialGameIds = Object.keys(process.env)
      .filter(key => key.startsWith('ACCESS_CODE_'))
      .map(key => key.replace('ACCESS_CODE_', ''));
    
    for (const id of potentialGameIds) {
      if (id.startsWith(gameIdPart) && process.env[`ACCESS_CODE_${id}`] === code) {
        // Redirect to game page with code in query param to grant access
        redirect(`/games/${id}?code=${code}`);
      }
    }
    return { success: false, message: 'Access code not found or expired.' };
  }
}
