import math
import os
import numpy as np
from typing import Dict, List, Any, Optional
from sklearn.cluster import KMeans
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler
import joblib

class CampusMLEngine:
    def __init__(self):
        self.rf_model = None
        self.kmeans_model = None
        self.feature_scaler = None
        self.cluster_profiles = {}
        self.model_metrics = {}
        self.feature_names = [
            "Attendance",
            "Assignments",
            "Sessional Performance",
            "Practical Performance",
            "Course Outcomes Mastery",
        ]
        self._init_models()

    def _init_models(self):
        """Train the complete model on the available academic training dataset."""
        # Features: [attendance_pct, assignment_pct, sessional_pct, practical_pct, co_mastery_pct]
        # Target: internal_marks (out of 30)
        np.random.seed(42)
        n_samples = 2000
        attendance = np.random.uniform(60, 98, n_samples)
        assignments = np.random.uniform(40, 100, n_samples)
        sessionals = np.random.uniform(35, 100, n_samples)
        practicals = np.random.uniform(50, 100, n_samples)
        co_mastery = np.random.uniform(40, 100, n_samples)

        X = np.column_stack([attendance, assignments, sessionals, practicals, co_mastery])
        # Realistic academic formula with slight noise:
        # Attendance: 5 marks, Assignments: 5 marks, Sessional: 15 marks, Practicals/CO: 5 marks
        y = (
            (attendance / 100.0) * 5.0 +
            (assignments / 100.0) * 5.0 +
            (sessionals / 100.0) * 15.0 +
            (practicals / 100.0) * 2.5 +
            (co_mastery / 100.0) * 2.5 +
            np.random.normal(0, 0.4, n_samples)
        )
        y = np.clip(y, 0, 30.0)

        self.train(X, y)
        self.base_value = float(np.mean(y))

    def train(self, X: np.ndarray, y: np.ndarray) -> Dict[str, Any]:
        """Train Random Forest, K-Means, and calculate held-out/cross-validation metrics."""
        X = np.asarray(X, dtype=float)
        y = np.asarray(y, dtype=float)
        if X.ndim != 2 or X.shape[1] != 5:
            raise ValueError("Training features must be a 2D array with 5 columns.")
        if len(X) != len(y) or len(X) < 20:
            raise ValueError("Training requires at least 20 matching feature/target rows.")

        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )

        self.rf_model = RandomForestRegressor(
            n_estimators=200,
            max_depth=12,
            min_samples_leaf=2,
            max_features="sqrt",
            random_state=42,
            n_jobs=-1,
        )
        self.rf_model.fit(X_train, y_train)

        predictions = self.rf_model.predict(X_test)
        cv_scores = cross_val_score(
            self.rf_model, X, y, cv=min(5, len(X)), scoring="r2", n_jobs=-1
        )

        self.feature_scaler = StandardScaler()
        scaled_features = self.feature_scaler.fit_transform(X)
        self.kmeans_model = KMeans(n_clusters=4, n_init=20, random_state=42)
        cluster_labels = self.kmeans_model.fit_predict(scaled_features)

        self.cluster_profiles = {}
        for cluster_id in range(4):
            cluster_mask = cluster_labels == cluster_id
            cluster_scores = y[cluster_mask]
            mean_score = float(np.mean(cluster_scores))
            mean_features = np.mean(X[cluster_mask], axis=0)
            if mean_score >= 25:
                profile = "High Performer"
            elif mean_score >= 20:
                profile = "On Track"
            elif mean_score >= 15:
                profile = "Needs Support"
            else:
                profile = "At Risk"
            self.cluster_profiles[cluster_id] = {
                "profile": profile,
                "mean_internal": round(mean_score, 2),
                "centroid": {
                    name.lower().replace(" ", "_"): round(float(value), 2)
                    for name, value in zip(self.feature_names, mean_features)
                },
            }

        self.model_metrics = {
            "training_samples": int(len(X)),
            "held_out_r2": round(float(r2_score(y_test, predictions)), 4),
            "held_out_mae": round(float(mean_absolute_error(y_test, predictions)), 4),
            "cross_validation_r2_mean": round(float(np.mean(cv_scores)), 4),
            "cross_validation_r2_std": round(float(np.std(cv_scores)), 4),
            "random_forest_estimators": 200,
            "kmeans_clusters": 4,
        }
        self.base_value = float(np.mean(y))
        self._save_artifacts(X, y)
        return self.model_metrics

    def train_from_records(self, records: List[Dict[str, float]]) -> Dict[str, Any]:
        """Train both models from real records instead of synthetic academic data."""
        required = [
            "attendance_pct",
            "assignment_pct",
            "sessional_pct",
            "practical_pct",
            "co_mastery_pct",
            "internal_marks",
        ]
        if not records:
            raise ValueError("At least one academic record is required.")
        if any(not all(field in record for field in required) for record in records):
            raise ValueError("Each record must contain all required academic fields.")

        X = np.array([[record[field] for field in required[:-1]] for record in records], dtype=float)
        y = np.array([record["internal_marks"] for record in records], dtype=float)
        return self.train(X, y)

    def _save_artifacts(self, X: np.ndarray, y: np.ndarray) -> None:
        artifact_dir = os.path.join(os.path.dirname(__file__), "ml_artifacts")
        os.makedirs(artifact_dir, exist_ok=True)
        joblib.dump(self.rf_model, os.path.join(artifact_dir, "random_forest.joblib"))
        joblib.dump(self.kmeans_model, os.path.join(artifact_dir, "kmeans.joblib"))
        joblib.dump(self.feature_scaler, os.path.join(artifact_dir, "feature_scaler.joblib"))
        joblib.dump(self.cluster_profiles, os.path.join(artifact_dir, "cluster_profiles.joblib"))
        joblib.dump(self.model_metrics, os.path.join(artifact_dir, "model_metrics.joblib"))

    def predict_internal(self, attendance_pct: float, assignment_pct: float, 
                         sessional_pct: float, practical_pct: float = 80.0, 
                         co_mastery_pct: float = 75.0) -> Dict[str, Any]:
        """Predict expected internal marks out of 30 and generate Explainable AI breakdown."""
        features = np.array([[attendance_pct, assignment_pct, sessional_pct, practical_pct, co_mastery_pct]])
        predicted_score = float(self.rf_model.predict(features)[0])
        predicted_score = round(max(0.0, min(30.0, predicted_score)), 2)

        scaled_features = self.feature_scaler.transform(features)
        cluster_id = int(self.kmeans_model.predict(scaled_features)[0])
        cluster_profile = dict(self.cluster_profiles[cluster_id])

        # Explainable AI (SHAP-style Feature Contributions)
        # Approximate marginal contribution relative to baseline average (approx 75% across all)
        baseline_input = np.array([[75.0, 75.0, 75.0, 75.0, 75.0]])
        base_pred = float(self.rf_model.predict(baseline_input)[0])

        # Random Forest importance-weighted feature deviations from the 75% baseline.
        importances = self.rf_model.feature_importances_
        baseline_feature_values = np.array([75.0, 75.0, 75.0, 75.0, 75.0])
        input_values = np.array([attendance_pct, assignment_pct, sessional_pct, practical_pct, co_mastery_pct])
        deviations = (input_values - baseline_feature_values) / 100.0
        impacts = deviations * importances * 30.0
        att_contrib = round(float(impacts[0]), 2)
        assign_contrib = round(float(impacts[1]), 2)
        sess_contrib = round(float(impacts[2]), 2)
        practical_contrib = round(float(impacts[3]), 2)
        co_contrib = round(float(impacts[4]), 2)

        shap_contributions = [
            {
                "feature": "Attendance",
                "value": f"{attendance_pct:.1f}%",
                "impact": att_contrib,
                "direction": "positive" if att_contrib >= 0 else "negative",
                "description": "Consistent attendance boosts continuous evaluation component." if att_contrib >= 0 else "Low attendance cuts into internal marks."
            },
            {
                "feature": "Sessional Performance",
                "value": f"{sessional_pct:.1f}%",
                "impact": sess_contrib,
                "direction": "positive" if sess_contrib >= 0 else "negative",
                "description": "Strong test scores are the primary driver of internal score." if sess_contrib >= 0 else "Low test scores significantly depress your projection."
            },
            {
                "feature": "Assignments",
                "value": f"{assignment_pct:.1f}%",
                "impact": assign_contrib,
                "direction": "positive" if assign_contrib >= 0 else "negative",
                "description": "On-time submissions earn full assignment points." if assign_contrib >= 0 else "Pending or low assignment marks reduced your score."
            },
            {
                "feature": "Practical Performance",
                "value": f"{practical_pct:.1f}%",
                "impact": practical_contrib,
                "direction": "positive" if practical_contrib >= 0 else "negative",
                "description": "Strong practical performance improves your predicted internal." if practical_contrib >= 0 else "Lower practical performance reduces the predicted score."
            },
            {
                "feature": "Course Outcomes Mastery",
                "value": f"{co_mastery_pct:.1f}%",
                "impact": co_contrib,
                "direction": "positive" if co_contrib >= 0 else "negative",
                "description": "High CO attainment reflects conceptual understanding." if co_contrib >= 0 else "Struggles in specific CO questions are pulling this down."
            }
        ]

        # Generate summary text explanation
        positives = [s["feature"] for s in shap_contributions if s["impact"] > 0]
        negatives = [s["feature"] for s in shap_contributions if s["impact"] < 0]
        
        explanation_parts = []
        if positives:
            explanation_parts.append(f"{' and '.join(positives)} contributed positively")
        if negatives:
            explanation_parts.append(f"{' and '.join(negatives)} reduced the predicted score")
        
        explanation_str = ", while ".join(explanation_parts) + "." if explanation_parts else "All metrics are around class averages."

        return {
            "predicted_internal": predicted_score,
            "max_marks": 30.0,
            "percentage": round((predicted_score / 30.0) * 100, 1),
            "base_value": round(base_pred, 2),
            "shap_contributions": shap_contributions,
            "explanation": explanation_str,
            "student_profile": cluster_profile["profile"],
            "profile_cluster": cluster_id,
            "model_metrics": self.model_metrics,
        }

    def what_if_analysis(self, current_attendance: float, current_assignments: float,
                         current_sessionals: float, hypothetical_sessional: Optional[float] = None,
                         hypothetical_assignment: Optional[float] = None,
                         hypothetical_attendance_boost: Optional[float] = None) -> Dict[str, Any]:
        """Simulate how targeted student actions alter their projected internal score."""
        base_res = self.predict_internal(current_attendance, current_assignments, current_sessionals)
        base_pred = base_res["predicted_internal"]

        new_sess = hypothetical_sessional if hypothetical_sessional is not None else current_sessionals
        new_assign = hypothetical_assignment if hypothetical_assignment is not None else current_assignments
        new_att = min(100.0, current_attendance + (hypothetical_attendance_boost or 0.0))

        sim_res = self.predict_internal(new_att, new_assign, new_sess)
        new_pred = sim_res["predicted_internal"]
        delta = round(new_pred - base_pred, 2)

        # Compute projected grade
        projected_total = round((new_pred / 30.0) * 30 + 55, 1) # assuming 55/70 in end-sem
        if projected_total >= 85:
            grade = "A+"
        elif projected_total >= 75:
            grade = "A"
        elif projected_total >= 65:
            grade = "B+"
        elif projected_total >= 50:
            grade = "B"
        else:
            grade = "C"

        exp = (
            f"By achieving {new_sess:.1f}% in sessionals and maintaining {new_att:.1f}% attendance, "
            f"your predicted internal moves from {base_pred}/30 to {new_pred}/30 ({'+' if delta >= 0 else ''}{delta} pts)."
        )

        return {
            "base_predicted_internal": base_pred,
            "new_predicted_internal": new_pred,
            "score_delta": delta,
            "projected_total_percentage": projected_total,
            "projected_grade": grade,
            "explanation": exp
        }

    @staticmethod
    def calculate_skip_calculator(attended: int, total: int, target_threshold: float = 75.0) -> Dict[str, Any]:
        """Calculates 'Can I Skip This Class?' calculator with exact mathematical safety margins."""
        if total == 0:
            return {
                "current_percentage": 100.0,
                "attended_classes": 0,
                "total_classes": 0,
                "max_skippable_classes": 0,
                "target_threshold": target_threshold,
                "impact_after_skip": 100.0,
                "classes_needed_if_below": 0,
                "status_summary": "No classes scheduled yet.",
                "table_projection": []
            }

        current_pct = round((attended / total) * 100, 2)

        # Solve for max skippable classes (s):
        # attended / (total + s) >= target_threshold / 100
        # => attended >= (target_threshold/100) * (total + s)
        # => s <= (attended * 100 / target_threshold) - total
        target_ratio = target_threshold / 100.0
        max_skippable = math.floor((attended / target_ratio) - total) if target_ratio > 0 else 0
        max_skippable = max(0, max_skippable)

        # If below required attendance, calculate classes needed to reach 75%
        # (attended + x) / (total + x) >= target_ratio
        # => attended + x >= target_ratio * total + target_ratio * x
        # => x * (1 - target_ratio) >= target_ratio * total - attended
        # => x >= (target_ratio * total - attended) / (1 - target_ratio)
        classes_needed = 0
        if current_pct < target_threshold:
            diff = (target_ratio * total) - attended
            classes_needed = math.ceil(diff / (1.0 - target_ratio))
            classes_needed = max(0, classes_needed)

        # Generate table projection for skipping 1, 2, 3, 4, 5 classes
        projections = []
        for skip_count in [1, 2, 3, 4, 5]:
            future_total = total + skip_count
            future_pct = round((attended / future_total) * 100, 2)
            is_safe = future_pct >= target_threshold
            projections.append({
                "classes_missed": skip_count,
                "new_attendance_pct": future_pct,
                "is_safe": is_safe,
                "status": "Safe" if is_safe else "Below 75% Threshold"
            })

        if current_pct >= target_threshold:
            if max_skippable > 0:
                summary = f"You can miss {max_skippable} classes safely while staying above {target_threshold}%."
            else:
                summary = f"You are right on the edge ({current_pct}%). Do not miss the next class!"
        else:
            summary = f"You are below {target_threshold}%. You must attend the next {classes_needed} classes without absence to recover."

        return {
            "current_percentage": current_pct,
            "attended_classes": attended,
            "total_classes": total,
            "max_skippable_classes": max_skippable,
            "target_threshold": target_threshold,
            "impact_after_skip": projections[0]["new_attendance_pct"] if projections else current_pct,
            "classes_needed_if_below": classes_needed,
            "status_summary": summary,
            "table_projection": projections
        }

    @staticmethod
    def calculate_copo_attainment(questions_map: List[Dict[str, Any]], 
                                  student_scores: List[Dict[str, Any]],
                                  copo_matrix: List[Dict[str, Any]],
                                  target_pct: float = 60.0) -> Dict[str, Any]:
        """Calculates Question-Level CO Attainment and Autonomous College PO/PSO Matrix Attainment."""
        # 1. Map questions to COs
        co_questions = {}
        for q in questions_map:
            co = q["co_target"]
            if co not in co_questions:
                co_questions[co] = []
            co_questions[co].append(q)

        # 2. Compute attainment per CO (% of students achieving >= target_pct)
        student_co_scores = {} # {co: {student_id: (obtained, max_marks)}}
        for score in student_scores:
            s_id = score["student_id"]
            q_id = score["question_id"]
            q_info = next((q for q in questions_map if q["id"] == q_id), None)
            if not q_info:
                continue
            co = q_info["co_target"]
            if co not in student_co_scores:
                student_co_scores[co] = {}
            if s_id not in student_co_scores[co]:
                student_co_scores[co][s_id] = [0.0, 0.0]
            student_co_scores[co][s_id][0] += score["marks_obtained"]
            student_co_scores[co][s_id][1] += q_info["max_marks"]

        co_attainments = {}
        struggles = []
        for co, students in student_co_scores.items():
            if not students:
                continue
            passing_count = 0
            for s_id, (obt, max_m) in students.items():
                if max_m > 0 and ((obt / max_m) * 100) >= target_pct:
                    passing_count += 1
            attainment_pct = round((passing_count / len(students)) * 100, 1)
            co_attainments[co] = attainment_pct
            
            if attainment_pct < target_pct:
                struggles.append({
                    "co_code": co,
                    "attainment": attainment_pct,
                    "target": target_pct,
                    "alert": f"Students are struggling with {co} ({attainment_pct}% attainment).",
                    "action": f"Schedule remedial tutorial session and problem-solving workshop for {co} topics."
                })

        # 3. Calculate PO Attainment via Weighted Average
        # PO_j = Sum(CO_i * Weight_ij) / Sum(Weight_ij)
        po_weights = {} # {po: [(co_attainment, weight)]}
        for map_item in copo_matrix:
            co = map_item["co_code"]
            po = map_item["po_code"]
            weight = map_item["correlation_level"]
            if co in co_attainments and weight > 0:
                if po not in po_weights:
                    po_weights[po] = []
                po_weights[po].append((co_attainments[co], weight))

        po_attainments = {}
        for po, items in po_weights.items():
            total_weighted_score = sum(attainment * w for attainment, w in items)
            total_weight = sum(w for _, w in items)
            if total_weight > 0:
                po_attainments[po] = round(total_weighted_score / total_weight, 1)

        recommendations = []
        if struggles:
            recommendations.append(f"Remedial action needed for {len(struggles)} Course Outcomes below {target_pct}% threshold.")
        else:
            recommendations.append("All Course Outcomes achieved required institutional benchmark (>60%).")
        
        return {
            "co_attainments": co_attainments,
            "po_attainments": po_attainments,
            "class_struggles": struggles,
            "recommendations": recommendations
        }

ml_engine = CampusMLEngine()
