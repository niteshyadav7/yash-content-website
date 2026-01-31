package com.example.memorymatchcardgame

import android.content.Context
import android.content.Intent
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import com.example.memorymatchcardgame.databinding.ActivityMenuBinding

class MenuActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMenuBinding
    private var selectedTheme = "ANIMALS"
    private val themeNames = arrayOf("🐶 Animals", "🍎 Fruits", "🌟 Space", "🍕 Food", "🌸 Nature", "🐠 Ocean", "⚽ Sports", "🎵 Music")
    private val themeKeys = arrayOf("ANIMALS", "FRUITS", "SPACE", "FOOD", "NATURE", "OCEAN", "SPORTS", "MUSIC")
    private var isSoundEnabled = true

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMenuBinding.inflate(layoutInflater)
        setContentView(binding.root)
        
        // Hide action bar
        supportActionBar?.hide()
        
        loadSoundPreference()
        applyGradientToTitle()
        setupThemeSpinner()
        setupSoundToggle()
        setupClickListeners()
    }
    
    private fun loadSoundPreference() {
        val prefs = getSharedPreferences("MemoryGamePrefs", Context.MODE_PRIVATE)
        isSoundEnabled = prefs.getBoolean("SOUND_ENABLED", true)
        updateSoundIcon()
    }
    
    private fun setupSoundToggle() {
        binding.btnMenuSound.setOnClickListener {
            it.performHapticFeedback(android.view.HapticFeedbackConstants.VIRTUAL_KEY)
            isSoundEnabled = !isSoundEnabled
            
            // Save preference
            val prefs = getSharedPreferences("MemoryGamePrefs", Context.MODE_PRIVATE)
            prefs.edit().putBoolean("SOUND_ENABLED", isSoundEnabled).apply()
            
            updateSoundIcon()
        }
    }
    
    private fun updateSoundIcon() {
        if (isSoundEnabled) {
            binding.btnMenuSound.setImageResource(R.drawable.ic_sound_on)
        } else {
            binding.btnMenuSound.setImageResource(R.drawable.ic_sound_off)
        }
    }
    
    private fun applyGradientToTitle() {
        // Main title gradient (Gold -> Pink -> Purple)
        applyTextGradient(
            binding.tvTitle,
            intArrayOf(
                android.graphics.Color.parseColor("#FFD700"), // Gold
                android.graphics.Color.parseColor("#FF6B9D"), // Pink
                android.graphics.Color.parseColor("#C471F5")  // Purple
            )
        )
        
        // "Select Difficulty" label gradient (Orange -> Red)
        applyTextGradient(
            binding.tvSelectDifficulty,
            intArrayOf(
                android.graphics.Color.parseColor("#FFB347"), // Light Orange
                android.graphics.Color.parseColor("#FF6B6B")  // Red
            )
        )
    }
    
    private fun applyTextGradient(textView: android.widget.TextView, colors: IntArray) {
        textView.post {
            val paint = textView.paint
            val width = paint.measureText(textView.text.toString())
            val textShader = android.graphics.LinearGradient(
                0f, 0f, width, textView.textSize,
                colors,
                null,
                android.graphics.Shader.TileMode.CLAMP
            )
            textView.paint.shader = textShader
            textView.invalidate()
        }
    }
    
    private fun setupThemeSpinner() {
        val adapter = android.widget.ArrayAdapter(
            this,
            R.layout.spinner_item,
            themeNames
        )
        adapter.setDropDownViewResource(R.layout.spinner_dropdown_item)
        binding.spinnerTheme.adapter = adapter
        
        binding.spinnerTheme.onItemSelectedListener = object : android.widget.AdapterView.OnItemSelectedListener {
            override fun onItemSelected(parent: android.widget.AdapterView<*>?, view: android.view.View?, position: Int, id: Long) {
                selectedTheme = themeKeys[position]
            }
            
            override fun onNothingSelected(parent: android.widget.AdapterView<*>?) {
                // Keep default
            }
        }
    }
    
    override fun onResume() {
        super.onResume()
        // Refresh score when coming back from game
        loadBestScore()
    }

    private fun loadBestScore() {
        val sharedPreferences = getSharedPreferences("MemoryGamePrefs", Context.MODE_PRIVATE)
        val bestScore = sharedPreferences.getInt("BEST_SCORE", 0)
        binding.tvMenuBestScore.text = if (bestScore == 0) "Best: --" else "Best Score: $bestScore Moves"
        
        // Load stars for each difficulty
        updateDifficultyButtons(sharedPreferences)
    }
    
    private fun updateDifficultyButtons(prefs: android.content.SharedPreferences) {
        val easyStars = prefs.getInt("STARS_EASY", 0)
        val mediumStars = prefs.getInt("STARS_MEDIUM", 0)
        val hardStars = prefs.getInt("STARS_HARD", 0)
        val expertStars = prefs.getInt("STARS_EXPERT", 0)
        
        binding.btnEasy.text = "🟢 EASY (3x4) ${getStarDisplay(easyStars)}"
        binding.btnMedium.text = "🟡 MEDIUM (4x4) ${getStarDisplay(mediumStars)}"
        binding.btnHard.text = "🔴 HARD (4x5) ${getStarDisplay(hardStars)}"
        binding.btnExpert.text = "⚫ EXPERT (5x6) ${getStarDisplay(expertStars)}"
    }
    
    private fun getStarDisplay(stars: Int): String {
        return if (stars > 0) {
            "⭐".repeat(stars) + "☆".repeat(3 - stars)
        } else {
            ""
        }
    }

    private fun setupClickListeners() {
        binding.btnEasy.setOnClickListener {
            it.performHapticFeedback(android.view.HapticFeedbackConstants.VIRTUAL_KEY)
            startGameWithDifficulty("EASY")
        }

        binding.btnMedium.setOnClickListener {
            it.performHapticFeedback(android.view.HapticFeedbackConstants.VIRTUAL_KEY)
            startGameWithDifficulty("MEDIUM")
        }

        binding.btnHard.setOnClickListener {
            it.performHapticFeedback(android.view.HapticFeedbackConstants.VIRTUAL_KEY)
            startGameWithDifficulty("HARD")
        }

        binding.btnExpert.setOnClickListener {
            it.performHapticFeedback(android.view.HapticFeedbackConstants.VIRTUAL_KEY)
            startGameWithDifficulty("EXPERT")
        }

        binding.btnExit.setOnClickListener {
            it.performHapticFeedback(android.view.HapticFeedbackConstants.VIRTUAL_KEY)
            finishAffinity()
        }
    }

    private fun startGameWithDifficulty(difficulty: String) {
        val intent = Intent(this, MainActivity::class.java)
        intent.putExtra("DIFFICULTY", difficulty)
        intent.putExtra("THEME", selectedTheme)
        startActivity(intent)
        overridePendingTransition(android.R.anim.fade_in, android.R.anim.fade_out)
    }
}
