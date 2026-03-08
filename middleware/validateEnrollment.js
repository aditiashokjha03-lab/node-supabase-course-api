const validateEnrollment = (req, res, next) => {
    const { student_name, course_id } = req.body;

    if (!student_name || !course_id) {
        return res.status(400).send("400 Bad Request: Missing student_name or course_id");
    }
    next();
};

module.exports = validateEnrollment;