# Robotics School, Korean mode: translation rules

The reader is a Korean speaker learning robotics who will go on to read the English textbooks and papers. So the prose
is Korean and the terms of art stay in English, exactly as they are written in the papers. "Jacobian" is "Jacobian",
not "자코비안"; "Kalman filter" is "Kalman filter", not "칼만 필터"; "Bellman equation" would be "Bellman equation".

## 1. What stays in English (Latin script, same spelling and capitalisation as the source)

- **Every robotics term of art.**
  - Body and kinematics: link, joint, revolute joint, prismatic joint, actuator, end-effector, gripper, tool, base,
    manipulator, mobile manipulator, degrees of freedom (DOF), configuration, configuration space (C-space), joint space,
    task space, workspace, frame, pose, orientation, transform, homogeneous transform, rotation matrix, Euler angles,
    roll / pitch / yaw, quaternion, axis–angle, gimbal lock, SLERP, forward kinematics (FK), inverse kinematics (IK),
    DH parameters, Jacobian, pseudoinverse, damped least squares, singularity, manipulability, twist, wrench, redundancy.
  - Dynamics and control: dynamics, kinematics, torque, inertia, mass matrix, Coriolis, Lagrangian, gravity
    compensation, gear ratio, backdrivable, feedback, feedforward, PID, gain, setpoint, overshoot, steady-state error,
    integral windup, anti-windup, computed torque, impedance control, admittance control, stiffness, damping,
    compliance, MPC, sense–plan–act.
  - Grasping: grasp, force closure, form closure, friction cone, antipodal grasp, contact, pick-and-place.
  - Estimation and perception: state, belief, prior, posterior, likelihood, measurement, Bayes filter, Kalman filter,
    EKF, UKF, Kalman gain, covariance, particle filter, particle, resampling, odometry, dead reckoning, localization,
    mapping, SLAM, loop closure, pose graph, landmark, occupancy grid, ICP, point cloud, scan, pinhole camera,
    intrinsics, extrinsics, focal length, disparity, stereo, depth, LiDAR, IMU, encoder, feature, keypoint, bounding
    box, IoU, NMS, mAP.
  - Planning and locomotion: motion planning, path, trajectory, waypoint, roadmap, heuristic, admissible, consistent,
    node, edge, cost, collision checking, trajectory optimization, differential drive, holonomic, nonholonomic,
    pure pursuit, lookahead, MPPI, rollout, gait, stance, swing, ZMP, LIPM, support polygon, center of mass (CoM).
  - Learning: policy, reward, behavior cloning, imitation learning, demonstration, teleoperation, distribution shift,
    covariate shift, action chunking, diffusion policy, flow matching, sim-to-real, domain randomization, VLA,
    foundation model, token, embodiment, fine-tuning, pretraining, zero-shot, loss, gradient, batch, epoch,
    step, update, sample, sampling, noise, loop.
  - And every other term a Korean robotics researcher would say in English in a lab meeting. When unsure whether a word
    is a term of art, keep it in English.
- **Every proper noun**: people, labs, companies, robots, products, models, algorithms, benchmarks, datasets, paper and
  book titles, venues (Denavit, Hartenberg, Kalman, Modern Robotics, Probabilistic Robotics, UR5e, ANYmal, Atlas, ALOHA,
  A*, RRT*, PRM, DAgger, ORB-SLAM, RT-2, π0, ROS, MuJoCo, ICRA). Never write names in Hangul.
- Symbols, formulas, variable names, code, URLs, units, file names.
- The lesson label "Day 7" (it is a link label), the feature name "Paper Bible", and the 3-D view names
  "Iso / Front / Side / Top".

Attach Korean particles straight to the English word, chosen by how the word is pronounced:
joint를, link가, frame에서, pose는, torque를, Jacobian은, Kalman filter가, trajectory를.

**Gloss once.** Where the English lesson defines a term (it is in `<strong>`), keep the term in English and, if it is a
common noun with a standard Korean word, add that word once in parentheses right after the closing tag:
`<strong>joint</strong>(관절)`, `<strong>degrees of freedom</strong>(자유도)`, `<strong>forward kinematics</strong>(정기구학)`,
`<strong>frame</strong>(좌표계)`, `<strong>trajectory</strong>(궤적)`. After that use the English term alone. No gloss for
names (Jacobian, Kalman filter, A*, SLAM) and no gloss in papers, quizzes, figures or widgets. The glossary tab is the
exception: each glossary entry keeps the English term as its title and may give the Korean word once in its definition.

## 2. What becomes Korean

- All ordinary prose, and ordinary words that are not robotics jargon: 로봇, 팔 (arm; "two-link arm" → "2-link 팔",
  "the course arm" → "코스 팔"), 손, 손가락, 다리, 바퀴, 몸통, 모터, 센서, 카메라, 기어, 배터리, 행렬, 벡터, 축, 원점, 좌표,
  각도, 회전, 위치, 거리, 속도, 가속도, 힘, 질량, 무게, 마찰, 중력, 에너지, 시간, 오차, 확률, 분포, 평균, 분산, 함수,
  최적화, 파라미터, 모델, 데이터, 알고리즘, 신경망, 학습, 훈련, 시뮬레이션, 벤치마크, 실험, 논문, 연구, 지도 (map),
  장애물 (obstacle), 충돌 (collision), 목표 (goal, target), 시작 (start), 물체 (object), 환경, 제어 (control),
  제어기 (controller), 추정 (estimation), 인식 (perception, as an activity), 계획하다 (to plan).
- Field names: robotics → 로보틱스, machine learning → 머신러닝, deep learning → 딥러닝, reinforcement learning →
  강화학습 (RL stays), computer vision → 컴퓨터 비전, control theory → 제어 이론.
- A verb or adjective used casually may be natural Korean ("the robot plans a path" → "로봇이 path를 계획합니다"), but
  when the sentence is about the concept, use the term ("motion planning", "trajectory optimization").

## 3. Voice

- Lessons, papers and glossary: 합니다체 (…합니다, …입니다). Clear textbook Korean, short sentences. Translate the
  meaning, not the word order; no translationese (no "~에 의해", no stacked "~의 ~의", no "그것은").
- "Explain it to a 10-year-old" boxes: 해요체 (…예요, …해요), warm and simple, and still no jargon.
- Headings, table headers, labels, buttons: noun phrases without a sentence ending.
- Quotation marks around a passage quoted from a source: translate the passage into Korean and keep the quotation
  marks and the source chip. A famous phrase that is itself the point stays in English, with the meaning in parentheses
  the first time.

## 4. Fixed wording (use exactly these)

| English | Korean |
|---|---|
| Week 1 · Day 3 | 1주차 · Day 3 |
| Day 3 (anywhere) | Day 3 |
| Q1. … / Answer 3. … | Q1. … / 정답 3. … |
| Notice: | 눈여겨볼 점: |
| Try it: | 직접 해 보기: |
| Try it in Python / Output: | Python으로 해 보기 / 출력: |
| Cheat sheet | 치트 시트 |
| as of October 2026, as of Oct 2026 | 2026년 10월 기준 |
| Figure 3 (of a paper) | Figure 3 |
| lesson / widget / quiz / glossary | 레슨 / 위젯 / 퀴즈 / 용어집 |
| paper review, entry | 논문 리뷰 |
| derivation stepper | 단계별 유도 위젯 |
| 3-D viewer | 3-D 뷰어 |
| Reset / Step / Run / Play / Pause (buttons) | 초기화 / 한 step / 실행 / 재생 / 일시정지 ("▶ Play" → "▶ 재생") |
| drag to turn | 드래그해서 돌리기 |
| About 90 min · Needs Day 6 | 약 90분 · Day 6 필요 |
| Going deeper (optional): … | 더 깊이 (선택): … |
| Taught in Day 8 · Read time of the original: ~40 min | Day 8에서 다룸 · 원문 읽는 시간: 약 40분 |
| frame of a video | 프레임 (a coordinate frame stays "frame") |
| this course | 이 코스 |
| Next → / ← Back | 다음 → / ← 이전 |
| start / goal / obstacle / map (figure labels) | 시작 / 목표 / 장애물 / 지도 |
| time (s) | 시간 (s) |
| yes / no (table cells) | 예 / 아니오 |

The headings that repeat in every lesson and paper ("Today's big idea", "Check yourself", "Sources", "The problem", …)
are already translated in `common.ko.txt`; they are not in your file.

## 5. Mechanics

- Numbers: keep every digit exactly as written (10,000 stays 10,000; 0.9 stays 0.9; 77.9% stays 77.9%). Number words
  may become digits or Korean (two → 두, one million → 100만).
- Dates: "25 Oct 2026" → "2026년 10월 25일". ISO dates (2026-10-26) stay as they are.
- Tags: every tag of the English unit appears in the Korean unit, character for character (same attributes, same
  href). You may move a tag with its words to fit Korean word order. Never add, drop or edit a tag. Keep `&amp;`,
  `&lt;`, `&gt;` as entities.
- Source chips (`<a class="src" …>Author 2018</a>`) stay as they are and sit after the sentence they support.
- SVG labels (short units, often with `<tspan>`): room is tight. Hangul is about twice as wide as a Latin letter, so
  a Korean label should have at most about half as many characters as the English one. Most labels are terms and stay
  as they are.
- A unit that should stay exactly as in English: write `=` alone.
- `attr` units are plain text for screen readers (alt text, aria-label, placeholder): no tags and no double quotes.
