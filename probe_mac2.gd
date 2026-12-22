extends Node
# External probe 2: autoload through override.cfg. Mutes sound, saves nothing, quits by itself (about 2.5 minutes).
const SPOTS := [["yard", -2.0, 4.0, 0.0], ["street", 110.0, 93.0, 1.57], ["crossing", 121.0, 78.0, 3.14], ["desert", -420.0, 380.0, 0.0]]
var rows := []
var rid: RID
var boot := 0
func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	gs("GameState").set("no_save", true)
	AudioServer.set_bus_mute(0, true)
	_go.call_deferred()
func gs(n: String) -> Node: return get_node("/root/" + n)
func front() -> void:
	get_window().always_on_top = true
	DisplayServer.window_move_to_foreground()
func wait(sec: float) -> void:
	var t0 := Time.get_ticks_msec()
	while Time.get_ticks_msec() - t0 < sec * 1000.0: await get_tree().process_frame
func m(where: String, what: String) -> void:
	front()
	await wait(0.7)
	var ts := []
	var gpu := 0.0; var cpu := 0.0; var pro := 0.0
	var t0 := Time.get_ticks_usec(); var last := t0
	while Time.get_ticks_usec() - t0 < 2500000:
		await get_tree().process_frame
		var now := Time.get_ticks_usec()
		ts.append((now - last) / 1000.0); last = now
		gpu += RenderingServer.viewport_get_measured_render_time_gpu(rid)
		cpu += RenderingServer.viewport_get_measured_render_time_cpu(rid)
		pro += Performance.get_monitor(Performance.TIME_PROCESS) * 1000.0
	ts.sort()
	var n := ts.size()
	var r := {"at": where, "what": what, "fps": snappedf(n * 1e6 / (last - t0), 0.1), "ms_mid": snappedf(ts[n / 2], 0.01), "ms_p99": snappedf(ts[mini(n - 1, int(n * 0.99))], 0.01), "gpu": snappedf(gpu / n, 0.01), "cpu_draw": snappedf(cpu / n, 0.01), "script": snappedf(pro / n, 0.01),
		"draws": RenderingServer.viewport_get_render_info(rid, 0, 2), "shadow": RenderingServer.viewport_get_render_info(rid, 1, 2), "canvas": RenderingServer.viewport_get_render_info(rid, 2, 2), "ktri": RenderingServer.viewport_get_render_info(rid, 0, 1) / 1000, "focus": get_window().has_focus()}
	rows.append(r)
	print("PROBE ", JSON.stringify(r))
func _go() -> void:
	var t := get_tree()
	while t.current_scene == null or t.current_scene.get("hud") == null: await t.process_frame
	boot = Time.get_ticks_msec()
	var main := t.current_scene
	front()
	await wait(1.0)
	var GSt := gs("GameState")
	GSt.set("no_save", true)
	GSt.data.story.intro_seen = true
	if not GSt.data.has("look_str"): GSt.data.look_str = var_to_str({})
	main.hud._start_game()
	if main.hud.creator: main.hud.creator.visible = false
	DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_DISABLED)
	Engine.max_fps = 0
	var vp := t.root
	rid = vp.get_viewport_rid()
	RenderingServer.viewport_set_measure_render_time(rid, true)
	var info := {"gpu": RenderingServer.get_video_adapter_name(), "method": RenderingServer.get_current_rendering_method(), "window": str(DisplayServer.window_get_size()), "scale": vp.scaling_3d_scale, "msaa": vp.msaa_3d, "world_ready_ms": boot, "settings": gs("Settings").values}
	print("PROBE info ", JSON.stringify(info))
	for s in SPOTS:
		var P: Dictionary = GSt.data.player
		P.x = s[1]; P.z = s[2]; P.rot = s[3]
		main.cam.yaw = s[3] + PI
		main.cam.target = Vector3(s[1], 1.3, s[2])
		await wait(12.0)
		info["scale"] = vp.scaling_3d_scale
		await m(s[0], "base")
		await m(s[0], "base again")
		var sc := vp.scaling_3d_scale
		vp.scaling_3d_scale = sc * 0.5
		await m(s[0], "half resolution")
		vp.scaling_3d_scale = sc
		var sun: DirectionalLight3D = gs("TexasLab").daylight_sun
		if sun:
			sun.shadow_enabled = false
			await m(s[0], "no sun shadow")
			sun.shadow_enabled = true
		var ms := vp.msaa_3d
		vp.msaa_3d = Viewport.MSAA_DISABLED
		await m(s[0], "no msaa")
		vp.msaa_3d = ms
		var hid := []
		for c in t.root.find_children("*", "CanvasLayer", true, false):
			if c.visible: c.visible = false; hid.append(c)
		await m(s[0], "no 2D layers")
		for c in hid: c.visible = true
		vp.disable_3d = true
		await m(s[0], "no 3D")
		vp.disable_3d = false
		t.paused = true
		await m(s[0], "paused")
		t.paused = false
	var f := FileAccess.open("user://probe.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"info": info, "rows": rows}))
	f.close()
	print("PROBE DONE")
	OS.kill(OS.get_process_id())
