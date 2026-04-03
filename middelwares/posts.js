
import UserModel from "../models/user.js";

const validateApiKey = async (req, res, next) => {
  try {
    const { apiKey } = req.query;

    // Không có apiKey
    if (!apiKey) {
      return res.status(401).send({
        message: "Không thể xác thực apiKey"
      });
    }

    // Kiểm tra apiKey
    const user = await UserModel.findOne({ apiKey });
    if (!user) {
      return res.status(401).send({
        message: "apiKey không hợp lệ"
      });
    }

    // Lưu user 
    req.user = user;
    next(); 
  } catch (error) {
    res.status(500).send({
      message: "Lỗi xác thực apiKey"
    });
  }
};

export default validateApiKey;

