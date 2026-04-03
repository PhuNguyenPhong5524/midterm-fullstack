
import PostModel from "../models/posts.js";

export const createPost = async (req, res) => {
    try {
        const { content } = req.body;
        const user = req.user;
        if (!content) {
            return res.status(400).send({
                message: "Nội dung bài post là bắt buộc!"
            });
        }

        // Tạo post
        const post = await PostModel.create({
            userId: user._id,
            content: content
        });

        res.status(201).send({
            message: "Tạo bài post thành công",
            post
        });

    } catch (error) {
        res.status(500).send({
        message: "Lỗi khi tạo bài post"
        });
    }
}

export const updatePost = async (req, res) => {
    try {
        const { id } = req.params;
        const { content } = req.body;

    // kiểm tra bài post có tồn tại không
        const post = await PostModel.findById(id);
        if (!post) {
            return res.status(404).send({
            message: "Bài post không tồn tại"
            });
        }

    // kiểm tra content
        if (!content) {
            return res.status(400).send({
            message: "Nội dung bài post là bắt buộc"
            });
        }

    // cập nhật bài post
        post.content = content;
        post.updatedAt = new Date();

        await post.save();

        res.status(200).send({
            message: "Cập nhật bài post thành công",
            post
        });

    } catch (error) {
        res.status(500).send({
            message: "Lỗi khi cập nhật bài post"
        });
    }
}