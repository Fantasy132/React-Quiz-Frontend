import { Form, Input, Button } from 'antd';
import React from 'react';

const formItemLayout = {
    labelCol: { xs: { span: 24 }, sm: { span: 8 } },
    wrapperCol: { xs: { span: 24 }, sm: { span: 16 } },
};
const tailFormItemLayout = {
    wrapperCol: { xs: { span: 24, offset: 0 }, sm: { span: 16, offset: 8 } },
};

const App = () => {
    const [form] = Form.useForm();
    const onFinish = (values) => {
        console.log('Received values of form: ', values);
    };
    return (
        <Form
            {...formItemLayout}
            form={form}
            name="register"
            onFinish={onFinish}
            scrollToFirstError
        >
            <Form.Item
                name="username"
                label="题目"
                rules={[{
                    type: 'question',
                    message: 'The input is not valid question!',
                }, {
                    required: true,
                    message: 'Please input your question!',
                }]}
            >
                <Input />
            </Form.Item>

            <Form.Item
                name="options"
                label="选项"
                rules={[{
                    required: true,
                    message: 'Please input your options!',
                }]}
                hasFeedback
            >
                <Input />
            </Form.Item>

            <Form.Item
                name="answer"
                label="答案"
                rules={[{
                    required: true,
                    message: 'Please input your answer!',
                }]}
                hasFeedback
            >
                <Input />
            </Form.Item>


            <Form.Item {...tailFormItemLayout}>
                <Button type="primary" htmlType="submit">
                    提交
                </Button>
            </Form.Item>
        </Form>
    );
};
export default App;