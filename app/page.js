'use client';
import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Input, message } from "antd";
import axios from "axios";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/students");
      setStudents(res.data);
    } catch (err) {
      message.error("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAddStudent = async (values) => {
    try {
      await axios.post("/api/students", values);
      message.success("Student added successfully!");
      setIsModalOpen(false);
      form.resetFields();
      fetchStudents(); // refresh table
    } catch {
      message.error("Failed to add student");
    }
  };

  const columns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "NIS", dataIndex: "nis", key: "nis" },
    { title: "Class", dataIndex: "class", key: "class" },
    { title: "Major", dataIndex: "major", key: "major" },
  ];

  return (
    <div style={{ padding: 24 }}>
      <h1>Student List</h1>
      <Button type="primary" onClick={() => setIsModalOpen(true)}>
        Add Student
      </Button>
      <Table
        columns={columns}
        dataSource={students}
        rowKey="id"
        loading={loading}
        style={{ marginTop: 16 }}
      />

      <Modal
        title="Add Student"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleAddStudent}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="nis" label="NIS" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="class" label="Class" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="major" label="Major" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            Submit
          </Button>
        </Form>
      </Modal>
    </div>
  );
}
