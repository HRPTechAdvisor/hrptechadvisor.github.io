package com.hrptechadvisor.platformlab

import android.app.Activity
import android.os.Bundle
import android.widget.*
import android.view.ViewGroup

class MainActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val prefs = getSharedPreferences("lab", MODE_PRIVATE)
        val layout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(24, 24, 24, 24)
        }
        val title = TextView(this).apply { text = "HRP Platform Lab"; textSize = 24f }
        val field = EditText(this).apply {
            hint = "Engineering note"
            setText(prefs.getString("note", ""))
            contentDescription = "Engineering note"
        }
        val status = TextView(this)
        val button = Button(this).apply {
            text = "Save locally"
            setOnClickListener {
                prefs.edit().putString("note", field.text.toString()).apply()
                status.text = "Saved on this device"
            }
        }
        listOf(title, field, button, status).forEach { layout.addView(it, ViewGroup.LayoutParams(-1, -2)) }
        setContentView(layout)
    }
}
