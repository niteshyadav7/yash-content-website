package com.example.memorymatchcardgame

import android.animation.Animator
import android.animation.AnimatorListenerAdapter
import android.animation.ObjectAnimator
import android.content.Context
import android.os.Bundle
import android.view.View
import android.view.animation.AccelerateDecelerateInterpolator
import android.view.animation.DecelerateInterpolator
import android.widget.GridLayout
import android.widget.ImageView
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.core.view.setPadding
import androidx.lifecycle.lifecycleScope
import com.example.memorymatchcardgame.databinding.ActivityMainBinding
import com.google.android.material.card.MaterialCardView
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding
    
    
    // Theme definitions using emojis
    private val themes = mapOf(
        "ANIMALS" to listOf("🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼", "🐨", "🐯", "🦁", "🐮", "🐷", "🐸", "🐵"),
        "FRUITS" to listOf("🍎", "🍊", "🍋", "🍌", "🍉", "🍇", "🍓", "🍒", "🍑", "🥭", "🍍", "🥥", "🥝", "🍈", "🫐"),
        "SPACE" to listOf("🌟", "⭐", "🌙", "☀️", "🪐", "🌍", "🌈", "☄️", "🛸", "🚀", "🛰️", "🌌", "🔭", "👽", "🌠"),
        "FOOD" to listOf("🍕", "🍔", "🌭", "🍟", "🍿", "🧀", "🥓", "🥚", "🍳", "🥞", "🧇", "🥐", "🍞", "🥖", "🥨"),
        "NATURE" to listOf("🌸", "🌺", "🌻", "🌷", "🌹", "🏵️", "🌼", "🍀", "🌿", "🌾", "🌵", "🌴", "🌳", "🌲", "🍁"),
        "OCEAN" to listOf("🐠", "🐟", "🐡", "🦈", "🐙", "🦑", "🦀", "🦞", "🦐", "🐚", "🪸", "🐬", "🐳", "🐋", "🦭"),
        "SPORTS" to listOf("⚽", "🏀", "🏈", "⚾", "🥎", "🎾", "🏐", "🏉", "🥏", "🎱", "🏓", "🏸", "🏒", "🏑", "🥍"),
        "MUSIC" to listOf("🎵", "🎶", "🎸", "🎹", "🎺", "🎷", "🥁", "🎻", "🪕", "🎼", "🎧", "🎤", "🎙️", "📻", "🔊")
    )
    
    private var currentTheme = "ANIMALS"
    private var currentIcons = themes["ANIMALS"]!!
    
    // We will use null or a specific resource for logic, 
    // but the visual relies on the card background drawable.
    private val cardBackDrawable = R.drawable.card_back_bg
    
    private val cards = mutableListOf<MemoryCard>()
    private var flippedCards = mutableListOf<MemoryCard>()
    private var matchedPairs = 0
    private var moves = 0
    private var bestScore = 0
    private var isProcessing = false
    
    // Difficulty settings
    private var difficulty = "MEDIUM"
    private var gridRows = 4
    private var gridCols = 4
    private var totalPairs = 8
    private var timerDuration = 60000L
    
    private var mediaPlayer: android.media.MediaPlayer? = null
    private var isSoundEnabled = true
    private lateinit var sharedPreferences: android.content.SharedPreferences
    
    private var countDownTimer: android.os.CountDownTimer? = null
    private var timeLeftInMillis: Long = 60000 // 60 seconds
    private var startTimeInMillis: Long = 60000

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)
        
        sharedPreferences = getSharedPreferences("MemoryGamePrefs", Context.MODE_PRIVATE)
        
        // Load sound preference
        isSoundEnabled = sharedPreferences.getBoolean("SOUND_ENABLED", true)
        
        // Get difficulty and theme from intent
        difficulty = intent.getStringExtra("DIFFICULTY") ?: "MEDIUM"
        currentTheme = intent.getStringExtra("THEME") ?: "ANIMALS"
        currentIcons = themes[currentTheme] ?: themes["ANIMALS"]!!
        configureDifficulty()

        // Hide action bar for full immersion
        supportActionBar?.hide()

        setupGame()
        setupBackgroundMusic()
        
        binding.btnReset.setOnClickListener {
            it.performHapticFeedback(android.view.HapticFeedbackConstants.VIRTUAL_KEY)
            setupGame()
        }
    }
    
    private fun configureDifficulty() {
        when (difficulty) {
            "EASY" -> {
                gridRows = 3
                gridCols = 4
                totalPairs = 6
                timerDuration = 90000L // 90 seconds
            }
            "MEDIUM" -> {
                gridRows = 4
                gridCols = 4
                totalPairs = 8
                timerDuration = 60000L // 60 seconds
            }
            "HARD" -> {
                gridRows = 4
                gridCols = 5
                totalPairs = 10
                timerDuration = 75000L // 75 seconds
            }
            "EXPERT" -> {
                gridRows = 5
                gridCols = 6
                totalPairs = 15
                timerDuration = 120000L // 120 seconds
            }
        }
        startTimeInMillis = timerDuration
    }
    
    private fun calculateStars(moves: Int, timeElapsed: Long): Int {
        // Star thresholds based on difficulty
        val (perfectMoves, goodMoves) = when (difficulty) {
            "EASY" -> Pair(12, 18)      // 6 pairs: 3★ ≤12 moves, 2★ ≤18 moves
            "MEDIUM" -> Pair(16, 24)    // 8 pairs: 3★ ≤16 moves, 2★ ≤24 moves
            "HARD" -> Pair(20, 30)      // 10 pairs: 3★ ≤20 moves, 2★ ≤30 moves
            "EXPERT" -> Pair(30, 45)    // 15 pairs: 3★ ≤30 moves, 2★ ≤45 moves
            else -> Pair(16, 24)
        }
        
        val timeThreshold = startTimeInMillis / 2 // Half the time for bonus star
        
        return when {
            moves <= perfectMoves && timeElapsed <= timeThreshold -> 3
            moves <= goodMoves -> 2
            else -> 1
        }
    }
    
    private fun saveStars(stars: Int) {
        val key = "STARS_$difficulty"
        val currentBest = sharedPreferences.getInt(key, 0)
        if (stars > currentBest) {
            sharedPreferences.edit().putInt(key, stars).apply()
        }
    }
    
    private fun getStarsForDifficulty(diff: String): Int {
        return sharedPreferences.getInt("STARS_$diff", 0)
    }
    
    
    private fun setupBackgroundMusic() {
        try {
            mediaPlayer = android.media.MediaPlayer.create(this, R.raw.background_music)
            mediaPlayer?.isLooping = true
            mediaPlayer?.setVolume(0.3f, 0.3f) // Set volume to 30% so it's background
            if (isSoundEnabled) {
                mediaPlayer?.start()
            }
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }
    
    override fun onResume() {
        super.onResume()
        try {
            if (isSoundEnabled && mediaPlayer != null && !mediaPlayer!!.isPlaying) {
                mediaPlayer?.start()
            }
        } catch (e: Exception) { e.printStackTrace() }
    }

    override fun onPause() {
        super.onPause()
        stopTimer() // Pause timer when app goes to background
        try {
            if (mediaPlayer != null && mediaPlayer!!.isPlaying) {
                mediaPlayer?.pause()
            }
        } catch (e: Exception) { e.printStackTrace() }
    }
    
    override fun onDestroy() {
        super.onDestroy()
        stopTimer()
        mediaPlayer?.release()
        mediaPlayer = null
    }

    private fun setupGame() {
        matchedPairs = 0
        moves = 0
        isProcessing = false
        binding.tvMoves.text = "Moves: 0"
        
        // Load Best Score
        bestScore = sharedPreferences.getInt("BEST_SCORE", 0)
        binding.tvBestScore.text = if (bestScore == 0) "Best: --" else "Best: $bestScore"
        
        // Reset timer
        stopTimer()
        timeLeftInMillis = startTimeInMillis
        updateTimerText()
        startTimer()
        
        binding.confettiView.stopConfetti() // Reset confetti
        binding.gridLayout.removeAllViews()
        flippedCards.clear()
        cards.clear()

        // Configure grid layout
        binding.gridLayout.columnCount = gridCols
        binding.gridLayout.rowCount = gridRows

        // Select required number of icons and create pairs
        val selectedIcons = currentIcons.shuffled().take(totalPairs)
        val gameIcons = (selectedIcons + selectedIcons).shuffled()
        
        // Calculate dynamic card size based on screen width
        val displayMetrics = resources.displayMetrics
        val screenWidth = displayMetrics.widthPixels
        val density = displayMetrics.density
        // Total valid width calculation
        // Padding: 24dp left + 24dp right = 48dp total
        val totalPaddingCmp = (48 * density).toInt()
        val availableWidth = screenWidth - totalPaddingCmp
        val cardWidth = (availableWidth / gridCols) - (12 * density).toInt() // margins between cards
        
        gameIcons.forEach { emoji ->
            val cardView = createCardView(cardWidth)
            val card = MemoryCard(emoji, cardView)
            cards.add(card)
            
            cardView.setOnClickListener {
                onCardClicked(card)
            }
            
            binding.gridLayout.addView(cardView)
        }
    }
    
    private fun startTimer() {
        countDownTimer = object : android.os.CountDownTimer(timeLeftInMillis, 1000) {
            override fun onTick(millisUntilFinished: Long) {
                timeLeftInMillis = millisUntilFinished
                updateTimerText()
                
                // Warning color when time is running out
                if (timeLeftInMillis <= 10000) {
                    binding.tvTimer.setTextColor(ContextCompat.getColor(this@MainActivity, R.color.button_color))
                }
            }

            override fun onFinish() {
                timeLeftInMillis = 0
                updateTimerText()
                showGameOverDialog()
            }
        }.start()
    }
    
    private fun stopTimer() {
        countDownTimer?.cancel()
    }
    
    private fun updateTimerText() {
        val seconds = (timeLeftInMillis / 1000).toInt()
        binding.tvTimer.text = "⏱ ${seconds}s"
        
        // Reset color if not in warning zone
        if (timeLeftInMillis > 10000) {
            binding.tvTimer.setTextColor(0xFFFFD700.toInt()) // Gold color
        }
    }

    private fun createCardView(size: Int): MaterialCardView {
        val card = MaterialCardView(this)
        
        val params = GridLayout.LayoutParams()
        params.width = size
        params.height = (size * 1.4).toInt()
        
        val margin = (4 * resources.displayMetrics.density).toInt()
        params.setMargins(margin, margin, margin, margin)
        card.layoutParams = params
        
        card.radius = (12 * resources.displayMetrics.density)
        card.cardElevation = (6 * resources.displayMetrics.density)
        // Set initial background to our gradient drawable
        card.setBackgroundResource(cardBackDrawable)
        
        // TextView for emoji display
        val textView = android.widget.TextView(this)
        val tvParams = android.view.ViewGroup.LayoutParams(
            android.view.ViewGroup.LayoutParams.MATCH_PARENT,
            android.view.ViewGroup.LayoutParams.MATCH_PARENT
        )
        textView.layoutParams = tvParams
        textView.gravity = android.view.Gravity.CENTER
        textView.textSize = (size * 0.4f) / resources.displayMetrics.density // Dynamic emoji size
        textView.tag = "EMOJI"
        
        card.addView(textView)
        
        return card
    }

    private fun onCardClicked(card: MemoryCard) {
        if (isProcessing || card.isFaceUp || card.isMatched) return

        card.view.performHapticFeedback(android.view.HapticFeedbackConstants.KEYBOARD_TAP)
        performFlip(card) {
            flippedCards.add(card)

            if (flippedCards.size == 2) {
                isProcessing = true
                checkForMatch()
            }
        }
    }

    private fun performFlip(card: MemoryCard, onFlipComplete: () -> Unit) {
        card.isFaceUp = true
        val view = card.view
        val textView = view.findViewWithTag<android.widget.TextView>("EMOJI")
        
        // Play flip sound
        playFlipSound()

        // 3D Flip Animation
        val scale = resources.displayMetrics.density
        view.cameraDistance = 8000 * scale

        val rotateOut = ObjectAnimator.ofFloat(view, "rotationY", 0f, 90f)
        rotateOut.duration = 200
        rotateOut.interpolator = DecelerateInterpolator()

        rotateOut.addListener(object : AnimatorListenerAdapter() {
            override fun onAnimationEnd(animation: Animator) {
                // Swap content at 90 degrees (invisible edge)
                view.setBackgroundResource(R.drawable.card_face_up_bg)
                textView.text = card.emoji
                
                // Rotate back in
                val rotateIn = ObjectAnimator.ofFloat(view, "rotationY", -90f, 0f)
                rotateIn.duration = 200
                rotateIn.interpolator = AccelerateDecelerateInterpolator()
                rotateIn.addListener(object : AnimatorListenerAdapter() {
                    override fun onAnimationEnd(animation: Animator) {
                        onFlipComplete()
                    }
                })
                rotateIn.start()
            }
        })
        rotateOut.start()
    }

    private fun flipBack(card: MemoryCard) {
        if (card.isMatched) return
        card.isFaceUp = false
        val view = card.view
        val textView = view.findViewWithTag<android.widget.TextView>("EMOJI")

        val rotateOut = ObjectAnimator.ofFloat(view, "rotationY", 0f, 90f)
        rotateOut.duration = 200
        rotateOut.interpolator = DecelerateInterpolator()

        rotateOut.addListener(object : AnimatorListenerAdapter() {
            override fun onAnimationEnd(animation: Animator) {
                // Swap content back
                view.setBackgroundResource(cardBackDrawable)
                textView.text = "" // clear emoji
                
                val rotateIn = ObjectAnimator.ofFloat(view, "rotationY", -90f, 0f)
                rotateIn.duration = 200
                rotateIn.interpolator = AccelerateDecelerateInterpolator()
                rotateIn.start()
            }
        })
        rotateOut.start()
    }
    
    private fun shakeCard(view: View) {
        val shake = ObjectAnimator.ofFloat(view, "translationX", 0f, -25f, 25f, -25f, 25f, -15f, 15f, -6f, 6f, 0f)
        shake.duration = 500
        shake.start()
    }

    private fun checkForMatch() {
        val card1 = flippedCards[0]
        val card2 = flippedCards[1]
        
        moves++
        binding.tvMoves.text = "Moves: $moves"

        if (card1.emoji == card2.emoji) {
            matchedPairs++
            // binding.tvScore.text = "Matches: $matchedPairs / 8" 
            
            card1.isMatched = true
            card2.isMatched = true
            
            // Play match success sound
            playMatchSound()
            
            lifecycleScope.launch {
                delay(300) // slight pause to see the match
                // Antigravity Animation
                animateAntigravity(card1.view)
                animateAntigravity(card2.view)
                
                card2.view.performHapticFeedback(android.view.HapticFeedbackConstants.CONFIRM)

                flippedCards.clear()
                isProcessing = false
                
                if (matchedPairs == totalPairs) {
                    // Stop the timer
                    stopTimer()
                    
                    // Check High Score
                    if (bestScore == 0 || moves < bestScore) {
                        bestScore = moves
                        sharedPreferences.edit().putInt("BEST_SCORE", bestScore).apply()
                        binding.tvBestScore.text = "Best: $bestScore"
                    }
                    
                    delay(500)
                    playWinSound()
                    binding.confettiView.startConfetti()
                    delay(1000)
                    showWinDialog()
                }
            }
        } else {
            // Wrong match - shake cards and play sound
            playWrongMatchSound()
            
            lifecycleScope.launch {
                shakeCard(card1.view)
                shakeCard(card2.view)
                delay(1000)
                flipBack(card1)
                flipBack(card2)
                flippedCards.clear()
                isProcessing = false
            }
        }
    }

    private fun animateAntigravity(view: View) {
        val screenHeight = resources.displayMetrics.heightPixels.toFloat()
        
        // Translation Y (Up)
        ObjectAnimator.ofFloat(view, "translationY", -screenHeight).apply {
            duration = 1200
            interpolator = androidx.interpolator.view.animation.FastOutSlowInInterpolator()
            start()
        }
        // Alpha (Fade out)
        ObjectAnimator.ofFloat(view, "alpha", 1f, 0f).apply {
            duration = 1000
            start()
        }
        // Rotation (Tumble effect)
        ObjectAnimator.ofFloat(view, "rotation", 0f, 360f).apply {
            duration = 1200
            start()
        }
    }

    private fun playWinSound() {
        if (!isSoundEnabled) return
        try {
            val toneGen = android.media.ToneGenerator(android.media.AudioManager.STREAM_MUSIC, 100)
            // Play a little melody
            lifecycleScope.launch {
                toneGen.startTone(android.media.ToneGenerator.TONE_DTMF_1, 150)
                delay(150)
                toneGen.startTone(android.media.ToneGenerator.TONE_DTMF_3, 150)
                delay(150)
                toneGen.startTone(android.media.ToneGenerator.TONE_DTMF_5, 150)
                delay(150)
                toneGen.startTone(android.media.ToneGenerator.TONE_DTMF_8, 300)
            }
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }
    
    private fun playFlipSound() {
        if (!isSoundEnabled) return
        try {
            val toneGen = android.media.ToneGenerator(android.media.AudioManager.STREAM_MUSIC, 50)
            toneGen.startTone(android.media.ToneGenerator.TONE_PROP_BEEP, 50)
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }
    
    private fun playMatchSound() {
        if (!isSoundEnabled) return
        try {
            val toneGen = android.media.ToneGenerator(android.media.AudioManager.STREAM_MUSIC, 80)
            lifecycleScope.launch {
                toneGen.startTone(android.media.ToneGenerator.TONE_CDMA_ALERT_CALL_GUARD, 200)
            }
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }
    
    private fun playWrongMatchSound() {
        if (!isSoundEnabled) return
        try {
            val toneGen = android.media.ToneGenerator(android.media.AudioManager.STREAM_MUSIC, 60)
            lifecycleScope.launch {
                toneGen.startTone(android.media.ToneGenerator.TONE_CDMA_ABBR_ALERT, 300)
            }
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }

    private fun showWinDialog() {
        if (isFinishing) return
        
        val timeElapsed = (startTimeInMillis - timeLeftInMillis) / 1000
        val timeElapsedMillis = startTimeInMillis - timeLeftInMillis
        
        // Calculate stars
        val stars = calculateStars(moves, timeElapsedMillis)
        saveStars(stars)
        
        // Create star display
        val starDisplay = "⭐".repeat(stars) + "☆".repeat(3 - stars)
        
        // Inflate custom dialog layout
        val dialogView = layoutInflater.inflate(R.layout.dialog_victory, null)
        
        // Set dialog content
        dialogView.findViewById<android.widget.TextView>(R.id.tvStars).text = starDisplay
        dialogView.findViewById<android.widget.TextView>(R.id.tvDifficulty).text = "Difficulty: ${difficulty.uppercase()}"
        dialogView.findViewById<android.widget.TextView>(R.id.tvMoves).text = "Moves: $moves"
        dialogView.findViewById<android.widget.TextView>(R.id.tvTime).text = "Time: ${timeElapsed}s"
        
        val dialog = AlertDialog.Builder(this)
            .setView(dialogView)
            .setCancelable(false)
            .create()
        
        // Make dialog background transparent
        dialog.window?.setBackgroundDrawable(android.graphics.drawable.ColorDrawable(android.graphics.Color.TRANSPARENT))
        
        // Set button listeners
        dialogView.findViewById<com.google.android.material.button.MaterialButton>(R.id.btnPlayAgain).setOnClickListener {
            dialog.dismiss()
            setupGame()
        }
        
        dialogView.findViewById<com.google.android.material.button.MaterialButton>(R.id.btnMenu).setOnClickListener {
            dialog.dismiss()
            finish()
        }
        
        dialog.show()
    }
    
    private fun showGameOverDialog() {
        if (isFinishing) return
        
        stopTimer()
        isProcessing = true // Prevent further moves
        
        // Inflate custom dialog layout
        val dialogView = layoutInflater.inflate(R.layout.dialog_game_over, null)
        
        // Set dialog content
        dialogView.findViewById<android.widget.TextView>(R.id.tvMatched).text = "Matched: $matchedPairs / $totalPairs pairs"
        
        val dialog = AlertDialog.Builder(this)
            .setView(dialogView)
            .setCancelable(false)
            .create()
        
        // Make dialog background transparent
        dialog.window?.setBackgroundDrawable(android.graphics.drawable.ColorDrawable(android.graphics.Color.TRANSPARENT))
        
        // Set button listeners
        dialogView.findViewById<com.google.android.material.button.MaterialButton>(R.id.btnTryAgain).setOnClickListener {
            dialog.dismiss()
            setupGame()
        }
        
        dialogView.findViewById<com.google.android.material.button.MaterialButton>(R.id.btnMenu).setOnClickListener {
            dialog.dismiss()
            finish()
        }
        
        dialog.show()
    }

    data class MemoryCard(
        val emoji: String,
        val view: MaterialCardView,
        var isFaceUp: Boolean = false,
        var isMatched: Boolean = false
    )
}
