CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON super_admin_audit_logs (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_qa_test_cases_project ON qa_test_cases (project_id);
CREATE INDEX IF NOT EXISTS idx_qa_bug_reports_test_case ON qa_bug_reports (test_case_id);
CREATE INDEX IF NOT EXISTS idx_scrum_comments_task ON scrum_comments (task_id);
CREATE INDEX IF NOT EXISTS idx_scrum_attachments_task ON scrum_attachments (task_id);
CREATE INDEX IF NOT EXISTS idx_dev_time_logs_task ON developer_time_logs (task_id);
