package com.example.memorymatchcardgame

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.util.AttributeSet
import android.view.View
import kotlin.random.Random

class ConfettiView @JvmOverloads constructor(
    context: Context, attrs: AttributeSet? = null, defStyleAttr: Int = 0
) : View(context, attrs, defStyleAttr) {

    private val particles = mutableListOf<Particle>()
    private val colors = listOf(
        Color.RED, Color.GREEN, Color.BLUE, Color.YELLOW, Color.CYAN, 
        Color.MAGENTA, Color.WHITE, 0xFFFFA500.toInt() // Orange
    )
    private var isActive = false
    private val paint = Paint(Paint.ANTI_ALIAS_FLAG)

    private class Particle(
        var x: Float,
        var y: Float,
        var speedX: Float,
        var speedY: Float,
        var color: Int,
        var size: Float
    )

    fun startConfetti() {
        particles.clear()
        repeat(100) {
            particles.add(
                Particle(
                    x = Random.nextFloat() * width,
                    y = -Random.nextFloat() * height * 0.5f, // Start above/near top
                    speedX = (Random.nextFloat() - 0.5f) * 10,
                    speedY = Random.nextFloat() * 15 + 5,
                    color = colors.random(),
                    size = Random.nextFloat() * 20 + 10
                )
            )
        }
        isActive = true
        invalidate()
    }
    
    fun stopConfetti() {
        isActive = false
        particles.clear()
        invalidate()
    }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        if (!isActive) return

        var activeParticles = 0
        
        particles.forEach { p ->
            if (p.y < height) {
                paint.color = p.color
                canvas.drawCircle(p.x, p.y, p.size, paint)
                
                p.x += p.speedX
                p.y += p.speedY
                p.speedY += 0.2f // Gravity
                
                // Sway
                p.speedX += (Random.nextFloat() - 0.5f) * 0.5f
                
                activeParticles++
            }
        }

        if (activeParticles > 0) {
            invalidate()
        } else {
            isActive = false
        }
    }
}
