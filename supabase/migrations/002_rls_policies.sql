/**
 * RLS Policies for ScopeLock Tables
 * CONSTITUTION.md Rule 12: All tables MUST have RLS enforced
 *
 * Policies:
 * - Users can only see agencies/subscriptions they own
 * - Users can only see projects for their agencies
 * - Public read on client portal projects (with token verification)
 */

-- Agency policies
CREATE POLICY "Users can view own agency"
  ON agency FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can create own agency"
  ON agency FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own agency"
  ON agency FOR UPDATE
  USING (auth.uid() = id);

-- Subscription policies
CREATE POLICY "Users can view own subscription"
  ON subscription FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM agency
      WHERE agency.id = subscription.agency_id
      AND agency.id = auth.uid()
    )
  );

CREATE POLICY "Users can update own subscription"
  ON subscription FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM agency
      WHERE agency.id = subscription.agency_id
      AND agency.id = auth.uid()
    )
  );

-- Project policies
CREATE POLICY "Users can view own projects"
  ON project FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM agency
      WHERE agency.id = project.agency_id
      AND agency.id = auth.uid()
    )
  );

CREATE POLICY "Users can create projects"
  ON project FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM agency
      WHERE agency.id = project.agency_id
      AND agency.id = auth.uid()
    )
  );

CREATE POLICY "Users can update own projects"
  ON project FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM agency
      WHERE agency.id = project.agency_id
      AND agency.id = auth.uid()
    )
  );

-- Scope record policies
CREATE POLICY "Users can view own scope records"
  ON scope_record FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM project
      INNER JOIN agency ON agency.id = project.agency_id
      WHERE project.id = scope_record.project_id
      AND agency.id = auth.uid()
    )
  );

CREATE POLICY "Users can create scope records"
  ON scope_record FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM project
      INNER JOIN agency ON agency.id = project.agency_id
      WHERE project.id = scope_record.project_id
      AND agency.id = auth.uid()
    )
  );

-- Change order policies
CREATE POLICY "Users can view own change orders"
  ON change_order FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM project
      INNER JOIN agency ON agency.id = project.agency_id
      WHERE project.id = change_order.project_id
      AND agency.id = auth.uid()
    )
  );

CREATE POLICY "Users can create change orders"
  ON change_order FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM project
      INNER JOIN agency ON agency.id = project.agency_id
      WHERE project.id = change_order.project_id
      AND agency.id = auth.uid()
    )
  );

-- PM integration policies
CREATE POLICY "Users can view own PM integrations"
  ON pm_integration FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM agency
      WHERE agency.id = pm_integration.agency_id
      AND agency.id = auth.uid()
    )
  );

CREATE POLICY "Users can create PM integrations"
  ON pm_integration FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM agency
      WHERE agency.id = pm_integration.agency_id
      AND agency.id = auth.uid()
    )
  );

CREATE POLICY "Users can update own PM integrations"
  ON pm_integration FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM agency
      WHERE agency.id = pm_integration.agency_id
      AND agency.id = auth.uid()
    )
  );
