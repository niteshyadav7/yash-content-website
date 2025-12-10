package `in`.thehype.test

import android.Manifest
import android.annotation.SuppressLint
import android.app.AlarmManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.TimePickerDialog
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.media.MediaPlayer
import android.os.Build
import android.os.Bundle
import android.provider.Settings
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.intPreferencesKey
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import androidx.lifecycle.lifecycleScope
import kotlinx.coroutines.flow.firstOrNull
import kotlinx.coroutines.launch
import java.util.Calendar

val Context.dataStore: DataStore<Preferences> by preferencesDataStore(name = "alarms")

data class AlarmItem(val hour: Int, val minute: Int, val amPm: String, val id: Int, val puzzleType: String, val isEnabled: Boolean)

class MainActivity : ComponentActivity() {

    companion object {
        var mediaPlayer: MediaPlayer? = null
        const val CHANNEL_ID = "alarm_channel"
        const val NOTIF_ID = 1001
    }

    private var alarmList by mutableStateOf(listOf<AlarmItem>())

    private val requestPermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { isGranted: Boolean ->
        if (isGranted) {
            // Permission is granted. You can now show notifications.
        } else {
            // Explain to the user that the feature is unavailable
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        installSplashScreen()
        createNotificationChannel()
        requestNotificationPermission()

        lifecycleScope.launch {
            loadAlarmsFromStorage()
            setContent { AlarmScreen() }
        }
    }

    private fun requestNotificationPermission() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                requestPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
            }
        }
    }

    private suspend fun saveAlarmsToStorage() {
        dataStore.edit { prefs ->
            prefs.clear()
            prefs[intPreferencesKey("size")] = alarmList.size
            alarmList.forEachIndexed { index, alarm ->
                prefs[stringPreferencesKey("hour_$index")] = alarm.hour.toString()
                prefs[stringPreferencesKey("minute_$index")] = alarm.minute.toString()
                prefs[stringPreferencesKey("ampm_$index")] = alarm.amPm
                prefs[intPreferencesKey("id_$index")] = alarm.id
                prefs[stringPreferencesKey("puzzletype_$index")] = alarm.puzzleType
                prefs[booleanPreferencesKey("isenabled_$index")] = alarm.isEnabled
            }
        }
    }

    private suspend fun loadAlarmsFromStorage() {
        val prefs = dataStore.data.firstOrNull()
        if (prefs == null) {
            alarmList = emptyList()
            return
        }
        val size = prefs[intPreferencesKey("size")] ?: 0
        val loaded = mutableListOf<AlarmItem>()
        for (i in 0 until size) {
            val h = prefs[stringPreferencesKey("hour_$i")]?.toIntOrNull() ?: 0
            val m = prefs[stringPreferencesKey("minute_$i")]?.toIntOrNull() ?: 0
            val ap = prefs[stringPreferencesKey("ampm_$i")] ?: "AM"
            val id = prefs[intPreferencesKey("id_$i")] ?: i
            val puzzleType = prefs[stringPreferencesKey("puzzletype_$i")] ?: "Math"
            val isEnabled = prefs[booleanPreferencesKey("isenabled_$i")] ?: true
            loaded.add(AlarmItem(h, m, ap, id, puzzleType, isEnabled))
        }
        alarmList = loaded.sortedWith(compareBy { it.hour * 60 + it.minute })
    }

    @OptIn(ExperimentalLayoutApi::class)
    @Composable
    fun AlarmScreen() {
        val context = LocalContext.current
        val calendar = Calendar.getInstance()
        var selectedHour by remember { mutableStateOf(calendar.get(Calendar.HOUR_OF_DAY)) }
        var selectedMinute by remember { mutableStateOf(calendar.get(Calendar.MINUTE)) }
        val puzzleTypes = listOf("Math", "Shake", "Pattern", "Sequence", "QR Code")
        val scope = rememberCoroutineScope()
        var message by remember { mutableStateOf("") }
        var selectedPuzzleType by remember { mutableStateOf(puzzleTypes.first()) }

        val timePickerDialog = TimePickerDialog(
            context,
            { _, hour: Int, minute: Int ->
                selectedHour = hour
                selectedMinute = minute
            },
            selectedHour,
            selectedMinute,
            false
        )

        Surface(modifier = Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.background) {
            Column(
                modifier = Modifier.fillMaxSize().padding(24.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text("⏰ Smart Alarm", color = MaterialTheme.colorScheme.onBackground, fontSize = 32.sp)
                Spacer(modifier = Modifier.height(40.dp))

                Box(
                    modifier = Modifier
                        .background(MaterialTheme.colorScheme.surfaceVariant, RoundedCornerShape(16.dp))
                        .padding(horizontal = 40.dp, vertical = 24.dp)
                        .clickable { timePickerDialog.show() },
                    contentAlignment = Alignment.Center
                ) {
                    val amPm = if (selectedHour < 12) "AM" else "PM"
                    val displayHour = if (selectedHour % 12 == 0) 12 else selectedHour % 12
                    Text(
                        "%02d:%02d %s".format(displayHour, selectedMinute, amPm),
                        color = MaterialTheme.colorScheme.onSurfaceVariant, fontSize = 60.sp
                    )
                }

                Spacer(modifier = Modifier.height(40.dp))

                Text("Dismiss Puzzle", color = MaterialTheme.colorScheme.onBackground, fontSize = 20.sp)
                Spacer(modifier = Modifier.height(10.dp))
                FlowRow(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    puzzleTypes.forEach { puzzle ->
                        FilterChip(
                            selected = selectedPuzzleType == puzzle,
                            onClick = { selectedPuzzleType = puzzle },
                            label = { Text(puzzle) },
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = MaterialTheme.colorScheme.primary,
                                selectedLabelColor = MaterialTheme.colorScheme.onPrimary,
                                containerColor = MaterialTheme.colorScheme.surfaceVariant,
                                labelColor = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        )
                    }
                }

                Spacer(modifier = Modifier.height(40.dp))

                Button(
                    onClick = {
                        val amPm = if (selectedHour < 12) "AM" else "PM"
                        val displayHour = if (selectedHour % 12 == 0) 12 else selectedHour % 12
                        val newId = (alarmList.maxOfOrNull { it.id } ?: -1) + 1
                        val newAlarm = AlarmItem(displayHour, selectedMinute, amPm, newId, selectedPuzzleType, isEnabled = true)
                        alarmList = (alarmList + newAlarm).sortedWith(compareBy { it.hour * 60 + it.minute })
                        setAlarm(selectedHour, selectedMinute, newId, selectedPuzzleType)
                        scope.launch { saveAlarmsToStorage() }
                        message = "Alarm set for %02d:%02d %s with %s puzzle".format(displayHour, selectedMinute, amPm, selectedPuzzleType)
                    },
                    modifier = Modifier.fillMaxWidth().height(50.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = MaterialTheme.colorScheme.primary),
                    shape = RoundedCornerShape(12.dp)
                ) { Text("Set Alarm", color = MaterialTheme.colorScheme.onPrimary, fontSize = 20.sp) }

                Spacer(modifier = Modifier.height(20.dp))
                Text(message, color = MaterialTheme.colorScheme.onBackground, fontSize = 18.sp, modifier = Modifier.padding(vertical = 10.dp))

                LazyColumn {
                    items(alarmList, key = { it.id }) { alarm ->
                        AlarmItemRow(
                            alarm = alarm,
                            onToggle = {
                                val updatedAlarm = alarm.copy(isEnabled = it)
                                alarmList = alarmList.map { item -> if (item.id == alarm.id) updatedAlarm else item }
                                if (updatedAlarm.isEnabled) {
                                    val hour24 = if (updatedAlarm.amPm == "PM" && updatedAlarm.hour != 12) (updatedAlarm.hour % 12) + 12 else if (updatedAlarm.amPm == "AM" && updatedAlarm.hour == 12) 0 else updatedAlarm.hour
                                    setAlarm(hour24, updatedAlarm.minute, updatedAlarm.id, updatedAlarm.puzzleType)
                                } else {
                                    cancelAlarm(alarm.id)
                                }
                                scope.launch { saveAlarmsToStorage() }
                            },
                            onDelete = {
                                cancelAlarm(alarm.id)
                                alarmList = alarmList.filter { it.id != alarm.id }
                                scope.launch { saveAlarmsToStorage() }
                            }
                        )
                    }
                }
            }
        }
    }

    @Composable
    fun AlarmItemRow(alarm: AlarmItem, onToggle: (Boolean) -> Unit, onDelete: () -> Unit) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 8.dp)
                .background(MaterialTheme.colorScheme.surfaceVariant, RoundedCornerShape(16.dp))
                .padding(horizontal = 16.dp, vertical = 8.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    "%02d:%02d %s".format(alarm.hour, alarm.minute, alarm.amPm),
                    color = MaterialTheme.colorScheme.onSurfaceVariant, fontSize = 28.sp
                )
                Text(
                    "Puzzle: ${alarm.puzzleType}",
                    color = MaterialTheme.colorScheme.onSurfaceVariant, fontSize = 14.sp
                )
            }
            Switch(checked = alarm.isEnabled, onCheckedChange = onToggle)
            IconButton(onClick = onDelete) {
                Icon(
                    imageVector = Icons.Filled.Delete,
                    contentDescription = "Delete Alarm",
                    tint = MaterialTheme.colorScheme.error
                )
            }
        }
    }

    @SuppressLint("MissingPermission") // Permission checked with canScheduleExactAlarms()
    private fun setAlarm(hour: Int, minute: Int, id: Int, puzzleType: String) {
        val alarmManager = getSystemService(ALARM_SERVICE) as AlarmManager
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && !alarmManager.canScheduleExactAlarms()) {
            Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM).also { startActivity(it) }
            return
        }

        val calendar = Calendar.getInstance().apply {
            set(Calendar.HOUR_OF_DAY, hour)
            set(Calendar.MINUTE, minute)
            set(Calendar.SECOND, 0)
            if (timeInMillis <= System.currentTimeMillis()) add(Calendar.DAY_OF_MONTH, 1)
        }

        val intent = Intent(this, AlarmReceiver::class.java)
        intent.putExtra("ALARM_ID", id)
        intent.putExtra("PUZZLE_TYPE", puzzleType)
        val pending = PendingIntent.getBroadcast(
            this,            id,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        alarmManager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, calendar.timeInMillis, pending)
    }

    private fun cancelAlarm(id: Int) {
        val intent = Intent(this, AlarmReceiver::class.java)
        val pending = PendingIntent.getBroadcast(
            this,            id,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val alarmManager = getSystemService(ALARM_SERVICE) as AlarmManager
        alarmManager.cancel(pending)
    }

    private fun stopAlarmSound() {
        mediaPlayer?.let {
            try {
                if (it.isPlaying) it.stop()
            } catch (_: Exception) { }
            try {
                it.release()
            } catch (_: Exception) { }
        }
        mediaPlayer = null

        NotificationManagerCompat.from(this).cancel(NOTIF_ID + 1)
    }

    private fun createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val name = "Alarm Channel"
            val descriptionText = "Channel for alarm notifications"
            val importance = NotificationManager.IMPORTANCE_HIGH
            val channel = NotificationChannel(CHANNEL_ID, name, importance).apply {
                description = descriptionText
            }
            val notificationManager = getSystemService(NOTIFICATION_SERVICE) as NotificationManager
            notificationManager.createNotificationChannel(channel)
        }
    }
}

class AlarmReceiver : BroadcastReceiver() {

    @SuppressLint("MissingPermission") // We check for the permission before posting the notification.
    override fun onReceive(context: Context?, intent: Intent?) {
        if (context == null) return

        if (MainActivity.mediaPlayer == null) {
            try {
                MainActivity.mediaPlayer = MediaPlayer.create(context, R.raw.alarm_sound)
                MainActivity.mediaPlayer?.isLooping = true
                MainActivity.mediaPlayer?.start()
            } catch (e: Exception) {
                e.printStackTrace()
            }
        } else {
            MainActivity.mediaPlayer?.isLooping = true
            if (MainActivity.mediaPlayer?.isPlaying == false) MainActivity.mediaPlayer?.start()
        }

        val puzzleType = intent?.getStringExtra("PUZZLE_TYPE") ?: "Math"

        val activityIntent = when (puzzleType) {
            "Shake" -> Intent(context, ShakeActivity::class.java)
            "Pattern" -> Intent(context, PatternActivity::class.java)
            "Sequence" -> Intent(context, SequenceActivity::class.java)
            "QR Code" -> Intent(context, QRCodeScannerActivity::class.java)
            else -> Intent(context, PuzzleActivity::class.java)
        }.apply {
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TASK
        }
        context.startActivity(activityIntent)

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU && ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            return
        }

        // Show a persistent notification that opens the correct puzzle
        val pendingIntent = PendingIntent.getActivity(context, 1, activityIntent, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)

        val notif = NotificationCompat.Builder(context, MainActivity.CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_alarm_clock)
            .setContentTitle("Alarm is ringing!")
            .setContentText("Click to solve the puzzle.")
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setContentIntent(pendingIntent)
            .setOngoing(true)
            .build()

        NotificationManagerCompat.from(context).notify(MainActivity.NOTIF_ID, notif)
    }
}

class StopAlarmReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context?, intent: Intent?) {
        try {
            MainActivity.mediaPlayer?.let {
                if (it.isPlaying) it.stop()
                it.release()
            }
        } catch (_: Exception) { }
        MainActivity.mediaPlayer = null

        if (context != null) NotificationManagerCompat.from(context).cancel(MainActivity.NOTIF_ID + 1)
    }
}
