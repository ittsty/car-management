import { useEffect, useState } from "react";
import { createCar, updateCar } from "../services/carServices";
import type { Car, CreateCarDto } from "../types/car";
import { Button, Form, Input, Space, message } from "antd";

interface CarFormProps {
  car?: Car | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function CarForm({ car, onSuccess, onCancel }: CarFormProps) {
  const [form] = Form.useForm<CreateCarDto>();
  const [loading, setLoading] = useState(false);

  const isEdit = Boolean(car);

  useEffect(() => {
    if (car) {
      form.setFieldsValue({
        registrationNumber: car.registrationNumber,
        brand: car.brand,
        model: car.model,
        notes: car.notes ?? "",
      });
    } else {
      form.resetFields();
    }
  }, [car, form]);

  const handleSubmit = async (values: CreateCarDto) => {
    try {
      setLoading(true);
      if (isEdit && car) {
        await updateCar(car._id, values);
        message.success("แก้ไขข้อมูลรถเรียบร้อยแล้ว");
      } else {
        await createCar(values);
        message.success("เพิ่มรถเรียบร้อยแล้ว");
      }
      form.resetFields();
      onSuccess();
    } catch (error: any) {
      console.error(error);

      const errorMessage =
        error.response?.data?.message || "ไม่สามารถบันทึกข้อมูลได้";

      if (Array.isArray(errorMessage)) {
        message.error(errorMessage.join(", "));
      } else {
        message.error(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form form={form} layout="vertical" onFinish={handleSubmit}>
      <Form.Item
        label="Registration Number"
        name="registrationNumber"
        rules={[
          {
            required: true,
            message: "กรุณากรอกทะเบียนรถ",
          },
          {
            max: 20,
            message: "ทะเบียนรถต้องไม่เกิน 20 ตัวอักษร",
          },
        ]}
      >
        <Input placeholder="เช่น กข-1234" />
      </Form.Item>

      <Form.Item
        label="Brand"
        name="brand"
        rules={[
          {
            required: true,
            message: "กรุณากรอกยี่ห้อรถ",
          },
          {
            max: 20,
            message: "ยี่ห้อต้องไม่เกิน 20 ตัวอักษร",
          },
        ]}
      >
        <Input placeholder="เช่น Toyota" />
      </Form.Item>

      <Form.Item
        label="Model"
        name="model"
        rules={[
          {
            required: true,
            message: "กรุณากรอกรุ่นรถ",
          },
          {
            max: 20,
            message: "รุ่นต้องไม่เกิน 20 ตัวอักษร",
          },
        ]}
      >
        <Input placeholder="เช่น Yaris" />
      </Form.Item>

      <Form.Item
        label="Notes"
        name="notes"
        rules={[
          {
            max: 500,
            message: "หมายเหตุต้องไม่เกิน 500 ตัวอักษร",
          },
        ]}
      >
        <Input.TextArea
          rows={4}
          placeholder="รายละเอียดเพิ่มเติม"
          showCount
          maxLength={500}
        />
      </Form.Item>

      <Form.Item style={{ marginBottom: 0 }}>
        <Space style={{ width: "100%", justifyContent: "flex-end" }}>
          <Button onClick={onCancel} disabled={loading}>
            Cancel
          </Button>

          <Button type="primary" htmlType="submit" loading={loading}>
            {isEdit ? "Update" : "Save"}
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
}
