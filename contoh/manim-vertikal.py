"""Contoh Manim vertikal 1080x1920 — judul + hitung 1-5.

Jalankan:
    pip install manim
    manim render -qm contoh/manim-vertikal.py JudulVertikal
"""
from manim import *

# Layout vertikal wajib eksplisit (9:16)
config.pixel_width = 1080
config.pixel_height = 1920
config.frame_width = 4.5
config.frame_height = 8.0


class JudulVertikal(Scene):
    def construct(self):
        judul = Text("Belajar bikin\nkonten", font_size=64, weight=BOLD)
        judul.to_edge(UP, buff=1.0)
        self.play(Write(judul), run_time=1.2)

        angka = VGroup(*[
            Text(str(i), font_size=90, color=YELLOW) for i in range(1, 6)
        ]).arrange(DOWN, buff=0.45)
        angka.next_to(judul, DOWN, buff=0.8)

        for n in angka:
            self.play(FadeIn(n, shift=UP * 0.3), run_time=0.45)

        penutup = Text("Mulai dari satu video.", font_size=40)
        penutup.to_edge(DOWN, buff=1.0)
        self.play(FadeIn(penutup), run_time=0.6)
        self.wait(1)
