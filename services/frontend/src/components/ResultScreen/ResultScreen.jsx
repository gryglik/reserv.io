// import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons'; // na tej lini się wywala xddd

export default function ResultScreen({ message, isSuccessful, children }) {
    return <div>
        {message}
        {/* {isSuccessful ? <CheckCircleOutlined /> : <CloseCircleOutlined />} */}
        {/* <p>{message}</p> */}
        {children}
    </div>
}