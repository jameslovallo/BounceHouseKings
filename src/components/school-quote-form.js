import { html, scss } from 'cuirk'
import { button, grid } from './index.js'

const formSubmitEndpoint = 'https://formsubmit.co/bouncehousekingsdetroit@gmail.com'

export const schoolQuoteForm = () => html`
	<form
		class="school-quote-form"
		action="${formSubmitEndpoint}"
		method="POST"
		accept-charset="UTF-8"
	>
		<input type="hidden" name="_subject" value="New school &amp; nonprofit quote request" />
		<input type="hidden" name="_template" value="table" />
		<input type="hidden" name="_captcha" value="true" />
		<input type="hidden" name="_next" value="https://bounce-house-kings.com/thank-you" />
		<input
			type="hidden"
			name="_blacklist"
			value="http://,https://,www.,bitcoin,casino,crypto,forex,loan,porn,seo services,viagra"
		/>
		<input
			type="text"
			name="_honey"
			class="school-quote-form__honey"
			tabindex="-1"
			autocomplete="off"
			aria-hidden="true"
		/>
		${grid({
			children: [
				html`
					<label>
						<span>Organization name<sup></sup></span>
						<input
							type="text"
							name="Organization"
							autocomplete="organization"
							maxlength="120"
							required
						/>
					</label>
				`,
				html`
					<label>
						<span>Contact email<sup></sup></span>
						<input
							type="email"
							name="email"
							autocomplete="email"
							maxlength="254"
							required
						/>
					</label>
				`,
				html`
					<label>
						<span>Number of books<sup></sup></span>
						<input
							type="number"
							name="Number of books"
							min="1"
							max="100000"
							step="1"
							inputmode="numeric"
							list="school-book-quantities"
							required
						/>
						<datalist id="school-book-quantities">
							<option value="25"></option>
							<option value="50"></option>
							<option value="100"></option>
						</datalist>
					</label>
				`,
				html`
					<label>
						<span>Date needed<sup></sup></span>
						<input type="date" name="Date needed" required />
					</label>
				`,
			],
		})}
		<label>
			<span>Interested in a bounce house rental?<sup></sup></span>
			<select name="Interested in a bounce house rental" required>
				<option value="" disabled selected>Select one</option>
				<option>Yes</option>
				<option>No</option>
				<option>Still deciding</option>
			</select>
		</label>
		${button({
			children: html`<span class="school-quote-form__button-label">Send Quote Request</span>`,
			type: 'submit',
			shape: 'rounded',
		})}
	</form>
`

schoolQuoteForm.style = scss`
	.school-quote-form {
		display: grid;
		gap: 1rem;

		.school-quote-form__honey {
			display: none;
		}

		label {
			display: grid;
			gap: 0.5rem;

			sup {
				color: #b42318;
				&:before {
					content: '*';
				}
			}

			input,
			select {
				border: 1px solid #9aacc2;
				border-radius: 0.35rem;
				font: inherit;
				min-height: 2.8rem;
				padding: 0.5rem 0.7rem;

				&:focus {
					border-color: var(--c-primary);
					outline: 2px solid var(--c-primary-2);
				}
			}
		}

		button {
			background: #123b93;
			color: white;
			font: inherit;
			font-weight: 700;
			min-height: 3rem;
			width: 100%;

			&:disabled {
				cursor: wait;
				opacity: 0.7;
			}
		}
	}
`
