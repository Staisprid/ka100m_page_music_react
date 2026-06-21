// import StudentProfile from "./StudentProfile";
// import StudentsList from "./StudentsList";


import StudentDetailPage from "./StudentDetailPage";
import StudentsListPage from "./StudentsListPage";


// import {TopStudentsTable} from '../components/TopStudentsTable';











function First() {
    return (
        <>
        <main className="main">
        <section className="hero" aria-labelledby="hero-title">
            <div className="hero__main container">
                <div className="hero__body">
                    <p className="hero__subtitle">
                        Добро пожаловать в мир музыки и творчества!
                    </p>
                    <h1 className="hero__title" id="hero-title">KA100M <span className="title-name"> studio </span></h1>
                    <div className="hero__description">
                        <p className="text">
                            Наш музыкальный студийный проект открывает двери каждому, кто мечтает прикоснуться к
                            искусству игры на гитаре и раскрыть талант музыканта. Здесь вас ждут профессиональные
                            преподаватели,
                            влюбленные в музыку, готовые поделиться секретами мастерства и вдохновением. Мы предлагаем
                            курсы
                            различной интенсивности и направления, рассчитанные на учеников любого уровня подготовки —
                            от
                            начинающих музыкантов до опытных исполнителей, желающих повысить своё мастерство.

                        </p>
                        <p className="text">
                            Мы уверены, что музыка — это способ выразить себя, почувствовать гармонию мира и зарядиться
                            позитивной энергией. Наша студия оборудована современными инструментами и оборудованием,
                            создавая
                            комфортные условия для занятий и развития музыкальных способностей. Для каждого ученика мы
                            составляем индивидуальную программу, учитывая личные предпочтения и цели.

                        </p>

                        <div className="hero__metrics metrics">
                            <dl className="metrics__list">
                                <div className="metrics__item">
                                    <dt className="metrics__key">Что ждёт наших студентов?</dt>
                                    <dd className="metrics__value">Возможность выступить на сцене и поучаствовать в
                                        концертах.</dd>
                                    <dd className="metrics__value">Создание собственного репертуара и развитие музыкального
                                        вкуса.</dd>
                                    <dd className="metrics__value">Приятная атмосфера творческого коллектива
                                        единомышленников.</dd>
                                    <dd className="metrics__value">Возможность выступить на сцене и поучаствовать в
                                        концертах.</dd>
                                </div>
                            </dl>
                        </div>
                        <p className="metrics__value">
                            Присоединяйтесь к нам и окунитесь в волшебный мир гитары, позвольте себе стать частью
                            большой семьи любителей музыки. Начните путь к своей мечте вместе с нами!
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section>
            <div className="container">
                <div className="table-bg">
                    <StudentsListPage/>
                    <StudentDetailPage/>
                     {/* <TopStudentsTable limit={4} /> */}
                </div>
            </div>
        </section>
        <section>
            <div className="teacher container">
                <h4 className="teacher__title">Наши учителя</h4>
                <p className="text">
                    Обучение музыкой под руководством наших педагогов — это путь к открытию новых горизонтов,
                    самовыражению и радости созидания прекрасного.
                </p>
                <div className="teacher__block">
                    <div className="circle-frame">
                        <img className="circle-frame__img" src="../images/Anton.jpg" alt="Ваше изображение здесь"/>
                    </div>
                    <div className="teacher__text">
                        <p className="text">
                            Антон — опытный музыкант и преподаватель, обладающий глубокими знаниями и богатым опытом в
                            области музыкального искусства. Его методика основана на индивидуальном подходе к каждому
                            ученику, позволяя раскрыть потенциал каждого желающего научиться играть на музыкальном
                            инструменте.
                        </p>
                    </div>

                    <div className="circle-frame">
                        <img className="circle-frame__img" src="../images/Anastasia.jpg" alt=" Ваше изображение здесь"/>
                    </div>
                    <div className="teacher__text">
                        <p className="text">
                            Анастасия — талантливый педагог, посвятившая себя развитию музыкальных способностей учеников
                            всех возрастов. Ее знания и опыт позволяют эффективно развивать музыкальные навыки учащихся,
                            создавая комфортные условия для творческого роста.
                        </p>
                    </div>
                </div>
            </div>
        </section>
        </main>
        </>
    );
}

export default First;