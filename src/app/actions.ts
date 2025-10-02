'use server';

import { z } from 'zod';

const BetSchema = z.object({
  minecraftName: z.string().min(3, 'Minecraft name must be at least 3 characters.'),
  discordUsername: z.string().min(2, 'Discord username must be at least 2 characters.'),
  policyAgreement: z.boolean().refine(val => val === true, 'You must agree to the policy.'),
  gameId: z.string(),
});

export async function placeBet(prevState: any, formData: FormData) {
  const rawFormData = Object.fromEntries(formData.entries());
  
  const parsed = BetSchema.safeParse({
    ...rawFormData,
    policyAgreement: rawFormData.policyAgreement === 'on',
  });

  if (!parsed.success) {
    return { success: false, message: 'Invalid form data.', errors: parsed.error.flatten().fieldErrors };
  }

  const { minecraftName, discordUsername, gameId } = parsed.data;
  
  // In a real app, you would store this bet in a database
  // and have a system to notify an admin.
  // For this demo, we'll generate a predictable access code and log it.
  const accessCode = `${gameId}-123`;
  
  console.log('--- NEW BET PLACED ---');
  console.log('Game:', gameId);
  console.log('Minecraft Name:', minecraftName);
  console.log('Discord Username:', discordUsername);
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


  return { 
    success: true, 
    message: 'Bet placed successfully! You will be contacted on Discord with a code once your payment is confirmed.' 
  };
}

export async function verifyCode(gameId: string, code: string) {
  'use server';
  
  const expectedCode = `${gameId}-123`;

  if (code === expectedCode) {
    return { success: true };
  }

  return { success: false, message: 'Invalid access code. Please try again.' };
}
