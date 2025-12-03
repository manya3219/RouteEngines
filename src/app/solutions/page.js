
import Main from '@/components/layout/Main';
import SolutionPage from '@/sections/SolutionPage';

export default function Page() {
    return (
        <>
            <Main
                page="solutions"
                active_page="solutions"
            >
                <SolutionPage/>
            </Main>
        </>
    );
}
