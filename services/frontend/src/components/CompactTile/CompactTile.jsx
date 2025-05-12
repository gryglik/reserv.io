import classes from './CompactTile.module.css';

export default function CompactTile({ children, isLoading, className, ...props }) {
    let combinedClassName = classes.compactTile
        + (isLoading ? ` ${classes.loading}` : '')
        + (className ? ` ${className}` : '');

    return (
        <div className={combinedClassName} {...props}>
            {!isLoading && children}

        </div>
    );
}