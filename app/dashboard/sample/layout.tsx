
// This layout does not override the parent layout
// It extends the parent layout

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <>
            {children}
        </>
    );
}