import { describe, expect, it } from "vitest";
import { findAD, resolveCurrentStoryIndex } from "../../src/helpers/domDetection";

describe("findAD", () => {
    it("recognizes Instagram's German Anzeige label", () => {
        const article = document.createElement("article");
        article.innerHTML = "<div><span>Anzeige</span></div>";

        expect(findAD(article)).toBe(true);
    });
});

describe("resolveCurrentStoryIndex", () => {
    it("uses the feed carousel's aria-current dot", () => {
        const article = document.createElement("article");
        article.innerHTML = "<div><button></button><button></button><button aria-current=\"step\"></button><button></button></div>";

        expect(resolveCurrentStoryIndex(article)).toBe(2);
    });

    it("uses the post page's active _acnf dot", () => {
        const article = document.createElement("article");
        article.innerHTML = "<div><div class=\"_acnb\"></div><div class=\"_acnb\"></div><div class=\"_acnb\"></div><div class=\"_acnb _acnf\"></div></div>";

        expect(resolveCurrentStoryIndex(article)).toBe(3);
    });
});
