type CheckCodeResponse = {
    correct: boolean;
};

export class KeypadService {
    public async checkCode(code: string): Promise<boolean> {
        const response: Response = await fetch(`${VITE_API_URL}/bassem/check-code/${code}`);
        const data: CheckCodeResponse = await response.json() as CheckCodeResponse;
        return data.correct;
    }
}
