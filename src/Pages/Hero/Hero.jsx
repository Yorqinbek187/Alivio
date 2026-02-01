import React from 'react'
import { useTranslation } from 'react-i18next'
import "./Hero.css"
import noutbook from "./imgs2/noutbook.png"
import daf from "./imgs2/daf.png"
import haha from "./imgs2/hahaha.png"
import qiz from "./imgs2/qiz.png"

const Hero = () => {
    const { t } = useTranslation()

    return (
        <>
            <div className='hero'>
                <div className='container'>
                    <div className='hero__container'>

                        <ul className='hero__list1'>
                            <li className='hero__item'>
                                <h1 className='hero__title'>
                                    {t("hero.U")}
                                </h1>
                                <p className='hero__text'>
                                    {t("hero.AAA")}
                                </p>
                            </li>
                        </ul>

                        <ul className='hero__list'>
                            <li className='hero__item1'>
                                <h1 className='hero__title1'>
                                    {t("heroSteps.step1Title")}
                                </h1>
                                <p className='hero__text1'>
                                    {t("heroSteps.step1Text")}
                                </p>
                                <img className='hero__img' src={noutbook} alt="" />
                            </li>

                            <li className='hero__item2'>
                                <h1 className='hero__title1'>
                                    {t("heroSteps.step2Title")}
                                </h1>
                                <p className='hero__text1'>
                                    {t("heroSteps.step2Text")}
                                </p>
                                <img className='hero__img' src={daf} alt="" />
                            </li>

                            <li className='hero__item1'>
                                <h1 className='hero__title1'>
                                    {t("heroSteps.step3Title")}
                                </h1>
                                <p className='hero__text1'>
                                    {t("heroSteps.step3Text")}
                                </p>
                                <img className='hero__img' src={qiz} alt="" />
                            </li>
                        </ul>

                    </div>
                </div>
            </div>

            <div className='section'>
                <div className='container'>
                    <div className='section__container'>
                        <ul className='section__list'>
                            <li className="section__item">
                                <h1 className='section__title'>
                                    {t("section.title")}
                                </h1>
                                <p className='section__text'>
                                    {t("section.text")}
                                </p>
                                <button className='section__btn'>
                                    {t("section.button")}
                                </button>
                            </li>
                            <li className='section__item1'>
                                <img className='section__img' src={haha} alt="" />
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Hero
