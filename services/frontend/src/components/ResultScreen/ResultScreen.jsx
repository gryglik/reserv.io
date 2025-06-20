import classes from './ResultScreen.module.css';
import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons'; // na tej lini się wywala xddd

export default function ResultScreen({ message, isSuccessful, children }) {
    return <div className={classes.resultScreen}>
        {isSuccessful ? <CheckCircleOutlined className={classes.resultIcon}/> : <CloseCircleOutlined className={classes.resultIcon} />}
        <p className={classes.resultMessage}>{message}</p>
        {children}
    </div>
}