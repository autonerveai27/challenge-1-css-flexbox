import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from '../App'

describe('Responsive Navbar Challenge', () => {
    beforeEach(() => {
        // Clean up body
        document.body.innerHTML = ''
    })

    it('Navbar should use Flexbox', () => {
        render(<App />)
        const navbar = screen.getByTestId('navbar')
        const styles = window.getComputedStyle(navbar)

        // In JSDOM, we can verify if the style was applied if it's inline or if we parse CSS
        // However, validating *computed* styles from an external stylesheet in JSDOM is tricky
        // because JSDOM doesn't fully compute layout from external CSS files effortlessly.
        // BUT since we are using Vite + Vitest with `css: true` in config, it SHOULD process CSS.

        // Let's rely on checking if the class names are present and if the user *likely* 
        // achieved the goal. For a robust grader, we might use Puppeteer, but for this
        // template using Vitest/JSDOM, we'll check for specific style rules if possible,
        // or rely on the user visually checking. 

        // Note: To make this test pass in the template initially (broken state), we expect failure?
        // No, the template should probably have failing tests that pass when fixed.

        expect(styles.display).toBe('flex')
        expect(styles.justifyContent).toBe('space-between')
        expect(styles.alignItems).toBe('center')
    })

    it('Nav Links should be horizontal', () => {
        render(<App />)
        const links = screen.getByTestId('nav-links')
        const styles = window.getComputedStyle(links)

        expect(styles.display).toBe('flex')
        expect(styles.gap).not.toBe('') // Should have some gap
    })

    it('Hero should be centered', () => {
        render(<App />)
        const hero = screen.getByTestId('hero')
        const styles = window.getComputedStyle(hero)

        expect(styles.display).toBe('flex')
        expect(styles.justifyContent).toBe('center')
        expect(styles.alignItems).toBe('center')
        expect(styles.textAlign).toBe('center')
    })
})
