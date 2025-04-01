type CheckCodeResponse = {
    correct: boolean;
};

export class KeypadService {
    public async checkCode(code: string): Promise<boolean> {
        console.log("Checking code:", code);
        const response: Response = await fetch(`${VITE_API_URL}keypad/check-code/${code}`);
        console.log("Response:", response);
        const data: CheckCodeResponse = await response.json() as CheckCodeResponse;
        return data.correct;
    }
}
