"use server";

import type { GenerateUselessFriendMatchOutput, GenerateUselessFriendMatchInput } from "@/ai/flows/generate-useless-friend-match";
import { incrementMatchCount, getMatchCounts as getCounts } from "@/services/match-service";

type ActionResult = 
  | { success: true; data: GenerateUselessFriendMatchOutput }
  | { success: false; error: string };

const createRandomResponse = (scenario: 'girls-seeking-boy' | 'boys-seeking-girl'): GenerateUselessFriendMatchOutput => {
  // Randomly pick person 1 or 2 as the useless friend
  const uselessFriendIndex = Math.random() < 0.5 ? 1 : 2;
  // The other person becomes part of the couple
  const coupleFriendIndex = uselessFriendIndex === 1 ? 2 : 1;
  
  return {
    uselessFriend: {
      index: uselessFriendIndex,
      reason: "Their vibes are just... hilariously off today. It's a gift, really.",
    },
    beautifulCouple: {
      index1: coupleFriendIndex,
      index2: 3, // The third person is always part of the couple
      reason: "They look like they're about to drop the hottest album of the year.",
    },
  };
};

export async function getUselessFriendMatch(
  input: GenerateUselessFriendMatchInput
): Promise<ActionResult> {
    try {
      const result = createRandomResponse(input.scenario);
      await incrementMatchCount(input.scenario);
      return { success: true, data: result };
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
        return { success: false, error: errorMessage };
    }
}

export async function getMatchCounts() {
    return await getCounts();
}
