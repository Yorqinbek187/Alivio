import React from 'react'
import { useTranslation } from 'react-i18next'
import logo1 from "./imgs1/Logo.svg"
import "./Header.css";

const Header = () => {
    const { t, i18n } = useTranslation()

    const changeLang = (e) => {
        i18n.changeLanguage(e.target.value)
    }

    return (
        <>
            <div className='header'>
                <div className='container'>
                    <div className='header__container'>
                        <ul className='heade__list'>
                            <li className='header__item'>
                                <img src={logo1} alt="asosiy_logo" />
                            </li>
                            <li className='header__item1'>
                                <a className='header__link' href="#">{t('nav.why')}</a>
                                <a className='header__link' href="#">{t('nav.solutions')}</a>
                                <a className='header__link' href="#">{t('nav.community')}</a>
                                <a className='header__link' href="#">{t('nav.pricing')}</a>
                            </li>
                            <li className='header__item2'>
                                <select onChange={changeLang} value={i18n.language}>
                                    <option value="ru">RU</option>
                                    <option value="uz">UZ</option>
                                    <option value="en">EN</option>
                                </select>
                                <button className='header__btn'>{t('buttons.signIn')}</button>
                                <button className='header__btn1'>{t('buttons.startTrial')}</button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className='main'>
                <div className='container'>
                    <div className='main__container'>
                        <ul className='main__list'>
                            <li className='main__item'>
                                <h1 className='main__title'>{t('main.Be')}</h1>
                                <p className='main__text'>{t('main.E')}</p>
                                <button className='main__btn'>{t('main.F')}</button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header