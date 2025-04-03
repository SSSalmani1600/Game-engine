/**
 * "author: Berdj"
 */
import { Request, Response } from "express";

export class NpcController {
    public CheckCode(req: Request, res: Response): void {
        const code: string = req.params.code;

        if (code === "studiekamer") {
            res.json({
                correct: true,
                message: `
                **Hints voor de vragen:**
                
                1. **Vraag 1:** 
                    - Hint: Ze worden vaak de ‘krachtcentrales’ van de cel genoemd. ⚡
                
                2. **Vraag 2:**
                    - Hint: Het was een van de grootste oorlogen in de geschiedenis, vaak aangeduid als 'de oorlog die een einde zou maken aan alle oorlogen'. 🌍

                3. **Vraag 3:**
                    - Hint: Het is bekend als de stad van de liefde en de Eiffeltoren. 🗼`,
            });
        }
        else if (code === "RekensomRoom") {
            res.json({
                correct: true,
                message: `
                **Hints voor de vragen:**
                
                - Er ligt een rekenmachine in de kamer, maak daar gebruik van`,
            });
        }
        else {
            res.json({
                correct: false,
                message: "Ongeldige code. Probeer het opnieuw!",
            });
        }
    }
}
