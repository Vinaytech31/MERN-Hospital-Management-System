import { Message } from '../lib/models/Message.ts';
import { catchAsync } from '../lib/utils/catchAsync.ts';
import { ErrorHandler } from '../lib/middleware/error.ts';

export const sendMessage = catchAsync(async (req: any, res: any, next: any) => {
    const { firstName, lastName, email, phone, message } = req.body;
    if (!firstName || !lastName || !email || !phone || !message) {
        return next(new ErrorHandler("Please Fill Full Form!", 400));
    }
    await (Message as any).create({ firstName, lastName, email, phone, message });
    res.status(200).json({ success: true, message: "Message Sent!" });
});

export const getAllMessages = catchAsync(async (req: any, res: any) => {
    const messages = await (Message as any).find();
    res.status(200).json({ success: true, messages });
});
