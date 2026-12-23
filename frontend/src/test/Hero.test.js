import React from 'react'; 
import {render, screen } from '@testing-library/react';
import "@testing-library/jest-dom"; 
import Hero from '../landing_page/home/Hero';
// Test Suite


describe ('Hero Component', () => {
    test('renders hero image', () => {
        render(<Hero />);
        const heroImage = screen.getByAltText("HeroImage");
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute('src', 'Media/Images/homeHero.png');
    });

     test('checks sign up button', () => {
        render(<Hero />);
        const singUpBotton = screen.getByRole('button', {name: "/signup now"});
        expect(singUpBotton).toBeInTheDocument();
        expect(singUpBotton).toHaveClass("btn-primary");
    })
})