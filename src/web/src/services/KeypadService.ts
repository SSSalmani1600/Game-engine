type CheckCodeResponse = {
    correct: boolean;
};

export class KeypadService {
    public async checkCode(code: string): Promise<boolean> {
        try {
            console.log("Checking code:", code);
            const response: Response = await fetch(`${VITE_API_URL}keypad/check-code/${code}`);
            console.log("Response:", response);

            if (!response.ok) {
                console.error("Server returned an error:", response.status, response.statusText);
                return false;
            }

            const data: CheckCodeResponse = await response.json() as CheckCodeResponse;

            return data.correct;
        }
        catch (error) {
            console.error("Error in KeypadService.checkCode:", error);
            return false;
        }
    }
}
