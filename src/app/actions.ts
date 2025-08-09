"use server";

import type { GenerateUselessFriendMatchOutput, GenerateUselessFriendMatchInput } from "@/ai/flows/generate-useless-friend-match";
import { incrementMatchCount, getMatchCounts as getCounts } from "@/services/match-service";

type ActionResult = 
  | { success: true; data: GenerateUselessFriendMatchOutput }
  | { success: false; error: string };

const createMockResponse = (scenario: 'girls-seeking-boy' | 'boys-seeking-girl'): GenerateUselessFriendMatchOutput => {
  const uselessFriendIndex = Math.random() < 0.5 ? 1 : 2;
  const coupleFriendIndex = uselessFriendIndex === 1 ? 2 : 1;
  
  return {
    uselessFriend: {
      index: uselessFriendIndex,
      reason: "Their vibes are just... hilariously off today. It's a gift, really.",
    },
    beautifulCouple: {
      index1: coupleFriendIndex,
      index2: 3,
      reason: "They look like they're about to drop the hottest album of the year.",
    },
  };
};

export async function getUselessFriendMatch(
  input: GenerateUselessFriendMatchInput
): Promise<ActionResult> {
    // AI call is disabled to prevent deployment issues. Returning mock data instead.
    const result = createMockResponse(input.scenario);
    await incrementMatchCount(input.scenario);
    return { success: true, data: result };
}

export async function getMatchCounts() {
    return await getCounts();
}
