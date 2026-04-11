import express, { type Request, type Response } from "express";
import { TSSCli } from "solana-mpc-tss-lib";
import {prismaClient} from "mpc-db/index";

const app = express();
const cli = new TSSCli("mainnet-beta");

app.use(express.json());

app.post("/create-user", async (req: Request, res: Response) => {
  const { userId } = req.body as { userId?: string };

  if (!userId) {
    res.status(400).json({
      message: "userId is required",
    });
    return;
  }

  try {
    const participant = await cli.generate();
    prismaClient.keyShare.create({
        data:{
            userId,
            PublicKey:participant.publicKey,
            secretKey:participant.secretKey,
        }
    })

    res.json({
      userId,
      publicKey: participant.publicKey,
    });
  } catch (error) {
    console.error("Failed to create MPC user", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});
