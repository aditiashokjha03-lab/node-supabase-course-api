const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');
const validateEnrollment = require('../middleware/validateEnrollment');

// 1. Get all courses
router.get('/courses', async (req, res) => {
    const { data, error } = await supabase.from('courses').select('*');
    if (error) {
        return res.status(500).json({ error: error.message });
    }
    res.json(data);
});

// 2. Enroll a student in a course
router.post('/enroll', validateEnrollment, async (req, res) => {
    const { student_name, course_id } = req.body;
    const { data, error } = await supabase.from('enrollments').insert([{ student_name, course_id }])
    .select();

    if (error) {
        return res.status(500).json({ error: error.message });
        res.status(201).json(data[0]);
    }
});

// 3. Get Enrollments for a course
router.get('/courses/:id/enrollments', async (req, res) => {
    const {id} = req.params;
    const {data, error} = await supabase.from('enrollments').select('student_name').eq('course_id', id);

    if (error) {
        return res.status(500).json({ error: error.message });
    }
    res.json(data);
});

module.exports = router;