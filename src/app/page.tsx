
// "use client";

// import StudentForm from "@/components/StudentForm";
// import EditStudentForm from "@/components/EditStudentForm";
// import { useEffect, useState } from "react";
// import { toast } from "sonner";
// import { LoaderCircle } from "lucide-react";

// interface Student { id: number, name: string, email: string, phone: string | null, course: string }

// const Page = () => {
//   const [students, setStudents] = useState<Student[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [showForm, setShowForm] = useState(false);
//   const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
//   const [deletingId, setDeletingId] = useState<number | null>(null);

//   const fetchStudents = async () => {
//     try {
//       const response = await fetch("/api/students");
//       const result = await response.json();

//       if (result.success) {
//         setStudents(result.data);
//       }
//     } catch (error) {
//       console.error("Students load nahi huay:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchStudents();
//   }, []);

//   const handleEdit = (student: Student) => {
//     setShowForm(false);
//     setSelectedStudent(student);
//   };

//   const handleDelete = async (id: number) => {
//     try {
//       setDeletingId(id);

//       const response = await fetch(`/api/students?id=${id}`, {
//         method: "DELETE",
//       });

//       const result = await response.json();

//       if (!response.ok) {
//         toast.error(result.message || "Student delete nahi hua");
//         return;
//       }

//       toast.success("Student deleted successfully!");

//       fetchStudents();
//     } catch (error) {
//       console.error(error);
//       toast.error("Something went wrong");
//     } finally {
//       setDeletingId(null);
//     }
//   };

//   return (
//     <main className="min-h-screen bg-slate-100 px-4 py-10 sm:px-6">
//       <div className="mx-auto max-w-6xl">

//         {/* Header */}
//         <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <h1 className="text-3xl font-bold tracking-tight text-slate-800">
//               Student Management
//             </h1>
//             <p className="mt-2 text-sm text-slate-500">
//               Manage and organize all your students in one place.
//             </p>
//           </div>

//           <button
//             onClick={() => setShowForm(!showForm)}
//             className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue-700"
//           >
//             {showForm ? "Close Form" : "+ Add Student"}
//           </button>
//         </div>
//         {showForm && (
//           <StudentForm
//             onClose={() => setShowForm(false)}
//             onStudentAdded={fetchStudents}
//             students={students}
//           />
//         )}
//         {selectedStudent && (
//           <EditStudentForm
//             student={selectedStudent}
//             onClose={() => setSelectedStudent(null)}
//             onStudentUpdated={fetchStudents}
//           />
//         )}

//         {/* Student Table */}
//         <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

//           <div className="border-b border-slate-100 px-6 py-5">
//             <h2 className="text-lg font-semibold text-slate-800">
//               All Students
//             </h2>
//             <p className="mt-1 text-sm text-slate-500">
//               Total students: {students.length}
//             </p>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full text-left">
//               <thead className="bg-slate-50">
//                 <tr className="border-b border-slate-200">
//                   <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                     ID
//                   </th>
//                   <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                     Student Name
//                   </th>
//                   <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                     Email
//                   </th>
//                   <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                     Phone
//                   </th>
//                   <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                     Course
//                   </th>
//                   <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {loading ? (
//                   <tr>
//                     <td colSpan={6} className="px-6 py-12 text-center text-sm text-slate-500">
//                       Loading students...
//                     </td>
//                   </tr>
//                 ) : students.length === 0 ? (
//                   <tr>
//                     <td colSpan={6} className="px-6 py-12 text-center text-sm text-slate-500">
//                       No students found.
//                     </td>
//                   </tr>
//                 ) : (
//                   students.map((student) => (
//                     <tr
//                       key={student.id}
//                       className="border-b border-slate-100 transition hover:bg-blue-50/50 last:border-0"
//                     >
//                       <td className="px-6 py-4 text-sm font-medium text-slate-500">
//                         #{student.id}
//                       </td>

//                       <td className="px-6 py-4 text-sm font-semibold text-slate-800">
//                         {student.name}
//                       </td>

//                       <td className="px-6 py-4 text-sm text-slate-600">
//                         {student.email}
//                       </td>

//                       <td className="px-6 py-4 text-sm text-slate-600">
//                         {student.phone || "-"}
//                       </td>

//                       <td className="px-6 py-4 text-sm text-slate-600">
//                         {student.course}
//                       </td>

//                       <td className="px-6 py-4">
//                         <div className="flex items-center gap-2">
//                           <button className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600 transition hover:bg-blue-100" onClick={() => handleEdit(student)}>
//                             Edit
//                           </button>

//                           <button
//                             disabled={deletingId === student.id}
//                             className="flex items-center gap-1.5 rounded-md bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-70"
//                             onClick={() => handleDelete(student.id)}
//                           >
//                             {deletingId === student.id ? (
//                               <>
//                                 <LoaderCircle size={14} className="animate-spin" />
//                                 Deleting...
//                               </>
//                             ) : (
//                               "Delete"
//                             )}
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>

//         </div>
//       </div>
//     </main>
//   );
// };

// export default Page;

"use client";

import StudentForm from "@/components/StudentForm";
import EditStudentForm from "@/components/EditStudentForm";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { LoaderCircle } from "lucide-react";

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  course: string;
}

const Page = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const fetchStudents = async () => {
    try {
      const response = await fetch("/api/students");
      const result = await response.json();

      if (result.success) {
        setStudents(result.data);
      }
    } catch (error) {
      console.error("Students load nahi huay:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleEdit = (student: Student) => {
    setShowForm(false);
    setSelectedStudent(student);
  };

  const handleDelete = async (id: number) => {
    try {
      setDeletingId(id);

      const response = await fetch(`/api/students?id=${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Student delete nahi hua");
        return;
      }

      toast.success("Student deleted successfully!");

      fetchStudents();
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-800">
              Student Management
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage and organize all your students in one place.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue-700"
          >
            {showForm ? "Close Form" : "+ Add Student"}
          </button>
        </div>

        {showForm && (
          <StudentForm
            onClose={() => setShowForm(false)}
            onStudentAdded={fetchStudents}
            students={students}
          />
        )}

        {selectedStudent && (
          <EditStudentForm
            student={selectedStudent}
            onClose={() => setSelectedStudent(null)}
            onStudentUpdated={fetchStudents}
          />
        )}

        {/* Student Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          {/* Table Header */}
          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="text-lg font-semibold text-slate-800">
              All Students
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Total students: {students.length}
            </p>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="flex h-48 w-full flex-col items-center justify-center gap-3">
              <LoaderCircle
                size={28}
                className="animate-spin text-blue-600"
              />
              <p className="text-sm font-medium text-slate-500">
                Loading students...
              </p>
            </div>
          ) : (
            /* Students Table */
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50">
                  <tr className="border-b border-slate-200">
                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      ID
                    </th>
                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Student Name
                    </th>
                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Email
                    </th>
                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Phone
                    </th>
                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Course
                    </th>
                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {students.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-12 text-center text-sm text-slate-500"
                      >
                        No students found.
                      </td>
                    </tr>
                  ) : (
                    students.map((student) => (
                      <tr
                        key={student.id}
                        className="border-b border-slate-100 transition hover:bg-blue-50/50 last:border-0"
                      >
                        <td className="px-6 py-4 text-sm font-medium text-slate-500">
                          #{student.id}
                        </td>

                        <td className="px-6 py-4 text-sm font-semibold text-slate-800">
                          {student.name}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600">
                          {student.email}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600">
                          {student.phone || "-"}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600">
                          {student.course}
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
                              onClick={() => handleEdit(student)}
                            >
                              Edit
                            </button>

                            <button
                              disabled={deletingId === student.id}
                              className="flex items-center gap-1.5 rounded-md bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-70"
                              onClick={() => handleDelete(student.id)}
                            >
                              {deletingId === student.id ? (
                                <>
                                  <LoaderCircle
                                    size={14}
                                    className="animate-spin"
                                  />
                                  Deleting...
                                </>
                              ) : (
                                "Delete"
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default Page;
