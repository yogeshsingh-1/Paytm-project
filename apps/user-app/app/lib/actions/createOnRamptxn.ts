"use server";
import { getServerSession } from "next-auth";
import prisma from "@repo/db/client";
import { authOptions } from "../auth";

export async function createOnRampTxt(amount: number, provider: string) {
  const session = await getServerSession(authOptions);
  const token = Math.random().toString();
  const userId = session?.user.id;

  if (!userId) {
    return { messsage: "User not login" };
  }

  await prisma.onRampTransaction.create({
    data: {
      userId :Number(userId),
      token,
      amount: amount,
      status: "Processing",
      startTime: new Date(),
      provider,
    },
  });
  return { message: "On ramp transaction added" };
}
