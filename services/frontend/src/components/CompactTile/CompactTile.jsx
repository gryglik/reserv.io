import classes from './CompactTile.module.css';

export default function CompactTile({ children, isLoading, ...props }) {
    const className = classes.compactTile + (isLoading ? ` ${classes.loading}` : '');

    return (
        <div className={className} {...props}>
            {!isLoading && children}

        </div>
    );
}