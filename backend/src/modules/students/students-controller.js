const asyncHandler = require("express-async-handler");
const { getAllStudents, addNewStudent, getStudentDetail, setStudentStatus, updateStudent } = require("./students-service");

const handleGetAllStudents = asyncHandler(async (req, res) => {
    const students = await getAllStudents({});

    res.json({ students });

});

const handleAddStudent = asyncHandler(async (req, res) => {
    //write your code
    const payload = req.body;

    const student = await addNewStudent(payload);

    res.json(student);
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
    //write your code
    const payload = req.body;
    const { id: userId } = req.params;

    console.log({userId, ...payload});

    const student = await updateStudent({userId, ...payload});

    res.json(student);
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
    //write your code
    const { id: studentId } = req.params;
    //console.log("student ID", studentId);
    const student = await getStudentDetail(studentId);

    // console.log(student);

    res.json(student);
});

const handleStudentStatus = asyncHandler(async (req, res) => {
    //write your code
    
    // A student doesnt have status

});

module.exports = {
    handleGetAllStudents,
    handleGetStudentDetail,
    handleAddStudent,
    handleStudentStatus,
    handleUpdateStudent,
};
