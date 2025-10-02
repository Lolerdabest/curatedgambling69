'use server';

import { z } from 'zod';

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


  return { 
    success: true, 
    message: 'Bet placed successfully! You will be contacted on Discord with a code once your payment is confirmed.' 
  };
}

export async function verifyCode(prevState: any, formData: FormData) {
  const gameId = formData.get('gameId') as string;
  const code = formData.get('code') as string;

  if (!gameId || !code) {
    return { success: false, message: 'Invalid submission.' };
  }
  
  const expectedCode = process.env[`ACCESS_CODE_${gameId}`];

  if (code === expectedCode) {
    return { success: true };
  }

  return { success: false, message: 'Invalid access code. Please try again.' };
}
