import { db } from "../config/database.js";

export async function getAllDiaries(req, res) {
  try {
    const search = String(req.query.search || "").trim();

    if (search) {
      const pattern = `%${search}%`;
      const [rows] = await db.execute(
        `SELECT * FROM diaries
         WHERE title LIKE ? OR preview LIKE ? OR body LIKE ?
         ORDER BY created_at DESC`,
        [pattern, pattern, pattern]
      );
      return res.json(rows);
    }

    const [rows] = await db.query("SELECT * FROM diaries ORDER BY created_at DESC");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Gagal mengambil data diary",
    });
  }
}

export async function getDiaryById(req, res) {
  try {
    const { id } = req.params;
    const [rows] = await db.execute("SELECT * FROM diaries WHERE id = ?", [id]);
    if (rows.length === 0) {
      return res.status(404).json({
        message: "Diary tidak ditemukan",
      });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Gagal mengambil detail diary",
    });
  }
}

export async function createDiary(req, res) {
  try {
    const { title, diary_date, body, mood = "" } = req.body;
    const cleanTitle = typeof title === "string" ? title.trim() : "";
    const cleanBody = typeof body === "string" ? body.trim() : "";

    if (!cleanTitle || !diary_date || !cleanBody) {
      return res.status(400).json({
        message: "title, diary_date, dan body wajib diisi",
      });
    }

    if (cleanTitle.length < 3) {
      return res.status(400).json({
        message: "title minimal 3 karakter",
      });
    }

    const preview = cleanBody.slice(0, 100);
    const [result] = await db.execute(
      `INSERT INTO diaries (title, diary_date, preview, body, mood)
       VALUES (?, ?, ?, ?, ?)`,
      [cleanTitle, diary_date, preview, cleanBody, String(mood).trim()]
    );

    const [rows] = await db.execute("SELECT * FROM diaries WHERE id = ?", [
      result.insertId,
    ]);
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Gagal menambahkan diary",
    });
  }
}

export async function updateDiary(req, res) {
  try {
    const { id } = req.params;
    const [oldRows] = await db.execute("SELECT * FROM diaries WHERE id = ?", [id]);
    if (oldRows.length === 0) {
      return res.status(404).json({
        message: "Diary tidak ditemukan",
      });
    }

    const old = oldRows[0];
    const nextTitle =
      req.body.title !== undefined ? String(req.body.title).trim() : old.title;
    const nextDate =
      req.body.diary_date !== undefined ? req.body.diary_date : old.diary_date;
    const nextBody =
      req.body.body !== undefined ? String(req.body.body).trim() : old.body;
    const nextMood =
      req.body.mood !== undefined ? String(req.body.mood).trim() : old.mood;
    const nextLiked =
      req.body.liked !== undefined ? Boolean(req.body.liked) : Boolean(old.liked);

    if (nextTitle.length < 3) {
      return res.status(400).json({
        message: "title minimal 3 karakter",
      });
    }

    if (!nextBody) {
      return res.status(400).json({
        message: "body wajib diisi",
      });
    }

    const preview = nextBody.slice(0, 100);
    await db.execute(
      `UPDATE diaries
       SET title = ?, diary_date = ?, preview = ?, body = ?, mood = ?, liked = ?
       WHERE id = ?`,
      [nextTitle, nextDate, preview, nextBody, nextMood, nextLiked, id]
    );

    const [rows] = await db.execute("SELECT * FROM diaries WHERE id = ?", [id]);
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Gagal memperbarui diary",
    });
  }
}

export async function deleteDiary(req, res) {
  try {
    const { id } = req.params;
    const [result] = await db.execute("DELETE FROM diaries WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Diary tidak ditemukan",
      });
    }
    res.json({
      message: "Diary berhasil dihapus",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Gagal menghapus diary",
    });
  }
}
