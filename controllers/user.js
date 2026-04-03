
import UserModel from "../models/user.js";

export const registerUser = async (req, res) => {
    try {
        const { userName, email, password } = req.body;
       
        if (!userName || !email || !password) {
          return res.status(400).send({
            message: "Yêu cầu đăng ký đầy đủ thông tin!"
          });
        }
        
        const userExist = await UserModel.findOne({ email });
        if (userExist) {
          return res.status(400).send({
            message: "Email đã được sử dụng!"
          });
        }
        // tạo user mới
            const user = await UserModel.create({
            userName,
            email,
            password
            });
        
            res.status(201).send({
            message: "Đăng ký thành công!",
            user
            });
    
      } catch (error) {
        res.status(500).send({
          message: "Lỗi khi đăng ký user"
        });
      }
}
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // check thiếu dữ liệu
            if (!email || !password) {
            return res.status(400).send({
                message: "Email và password là bắt buộc"
            });
            }

        const user = await UserModel.findOne({ email });
            if (!user) {
            return res.status(404).send({
                message: "User không tồn tại"
            });
            }

            if (user.password !== password) {
            return res.status(401).send({
                message: "Mật khẩu không đúng"
            });
            }

        // random 
            const randomString = Math.random().toString(36).substring(2) + "-" + Date.now();

        // tạo apiKey dựa trên thông tin user và random string
            const apiKey = `mern-${user._id}-${user.email}-${randomString}`;

        // lưu apiKey mới (mỗi lần đăng nhập apikey sẽ thay đổi)
            user.apiKey = apiKey;
            await user.save();

            res.status(200).send({
            message: "Đăng nhập thành công",
            apiKey: apiKey
            });

  } catch (error) {
    res.status(500).send({
      message: "Lỗi khi đăng nhập"
    });
  }
}