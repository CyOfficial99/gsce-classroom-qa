How to run project locally
1. Install dependencies
    i. npm install
    ii. modify PAYLOAD_SECRET & DATABASE_URI in .env file
    iii. install Postgre SQL Database
2. npm run seed (Populate courses, lessons linking teachers, and admins)
3. npm run dev

Database Choice: Selected PostgreSQL due to its strict relational integrity constraints. This choice makes enforcing foreign keys for relationships (like linking a `Lesson` back to a numeric `Course` ID, or connecting `Questions` to `Lessons`) incredibly robust and fast.

## Future Improvements

1. **Production Authentication:** Instead of using editable URL query parameters like ?teacherId=123, implement secure server-side authentication with HTTP-only cookies, since encrypted query parameters can still be leaked, reused, or manipulated and should not be trusted for authentication.
2. **Automated Testing Script:** Would improve the system by adding automated integration and access-control tests using Selenium to verify course visibility, lesson permissions, and frontend routes behave correctly after every change.

[Homepage Screenshot]
![Homepage Screenshot](./pic/main.png)

[Courses Screenshot]
![Courses Screenshot](./pic/all_courses.png)

[Details Screenshot]
![Details Screenshot](./pic/course_detail.png)

[Lesson Screenshot]
![Lesson Screenshot](./pic/lesson.png)

[Payment Required Screenshot]
![Payment Required Screenshot](./pic/payment_required.png)

[Optional Q&A Screenshot]
![Q&A Screenshot](./pic/qna.png)
