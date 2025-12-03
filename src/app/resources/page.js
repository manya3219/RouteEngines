
import Main from '@/components/layout/Main';
import ResourcePage from '@/sections/ResourcePage';

export default function Page() {
    return (
        <>
            <Main
                page="resources"
                active_page="resources"
            >
                <ResourcePage/>
            </Main>
        </>
    );
}
