import { Request, Response } from "express";

export class CalculatorController {
    public calculateSom(req: Request, res: Response): void {
        const som: string = req.query.som as string;

        if (!som) {
            res.status(400).json({ error: "No calculation provided" });
            return;
        }

        try {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
            const result: number = eval(som);
            res.json({ somAntwoord: result.toString() });
            console.log(`Received calculation request with som: ${som}`);
        }
        catch {
            res.status(400).json({ error: "Invalid calculation" });
        }
    }
}
