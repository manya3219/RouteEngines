
import Main from '@/components/layout/Main';
import ContactPage from '@/sections/ContactPage';

export default function Page() {
    return (
        <>
            <Main
                page="contact"
                active_page="contact"
            >
                <ContactPage />
            </Main>
        </>
    );
}